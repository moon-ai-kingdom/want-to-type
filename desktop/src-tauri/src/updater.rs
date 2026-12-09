use crate::AppState;
use serde::Serialize;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_updater::{Update, Updater, UpdaterExt};

#[derive(Debug, Clone, Serialize, PartialEq, Eq)]
pub struct UpdateInfo {
    pub available: bool,
    pub current_version: String,
    pub version: Option<String>,
    pub notes: Option<String>,
    pub pub_date: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
pub struct UpdateProgress {
    pub stage: String,
    pub downloaded: u64,
    pub total: Option<u64>,
    pub percent: u8,
}

struct UpdatingGuard<'a>(&'a AtomicBool);

impl Drop for UpdatingGuard<'_> {
    fn drop(&mut self) {
        self.0.store(false, Ordering::SeqCst);
    }
}

pub fn pick_trimmed_endpoint(env_val: Option<&str>, cfg_val: &str) -> Option<String> {
    if let Some(raw) = env_val {
        let trimmed = raw.trim();
        if !trimmed.is_empty() {
            return Some(trimmed.to_string());
        }
    }
    let cfg_trimmed = cfg_val.trim();
    if !cfg_trimmed.is_empty() {
        return Some(cfg_trimmed.to_string());
    }
    None
}

fn resolve_override_endpoint(app: &AppHandle) -> Option<String> {
    let env_val = std::env::var("WANTTOTYPE_UPDATE_ENDPOINT").ok();
    let cfg = crate::current_config(app);
    pick_trimmed_endpoint(env_val.as_deref(), &cfg.update_endpoint)
}

fn build_updater(app: &AppHandle) -> Result<Updater, String> {
    let mut builder = app.updater_builder();
    if let Some(raw_url) = resolve_override_endpoint(app) {
        let parsed = url::Url::parse(&raw_url).map_err(|e| format!("无效的更新地址: {e}"))?;
        builder = builder.endpoints(vec![parsed]).map_err(|e| e.to_string())?;
    }
    builder.build().map_err(|e| e.to_string())
}

fn sync_tray_update_label(app: &AppHandle, version: Option<&str>) {
    let state = app.state::<AppState>();
    if let Ok(guard) = state.tray.lock() {
        if let Some(controls) = guard.as_ref() {
            controls.set_update_available(version);
        }
    };
}

fn store_pending_update(app: &AppHandle, update: Option<Update>) {
    let state = app.state::<AppState>();
    if let Ok(mut guard) = state.pending_update.lock() {
        *guard = update;
    };
}

pub async fn check(app: &AppHandle) -> Result<UpdateInfo, String> {
    let current_version = app.package_info().version.to_string();
    let updater = build_updater(app)?;
    let found = updater.check().await.map_err(|e| e.to_string())?;

    if let Some(update) = found {
        let info = UpdateInfo {
            available: true,
            current_version,
            version: Some(update.version.clone()),
            notes: update.body.clone(),
            pub_date: update.date.map(|d| d.to_string()),
        };
        let version_ref = info.version.clone();
        store_pending_update(app, Some(update));
        sync_tray_update_label(app, version_ref.as_deref());
        let _ = app.emit_to("settings", "update-available", &info);
        Ok(info)
    } else {
        store_pending_update(app, None);
        sync_tray_update_label(app, None);
        Ok(UpdateInfo {
            available: false,
            current_version,
            version: None,
            notes: None,
            pub_date: None,
        })
    }
}

pub async fn install(app: &AppHandle) -> Result<(), String> {
    let state = app.state::<AppState>();
    if state
        .updating
        .compare_exchange(false, true, Ordering::SeqCst, Ordering::SeqCst)
        .is_err()
    {
        return Err("正在下载更新，请稍候".to_string());
    }
    let _guard = UpdatingGuard(&state.updating);

    let pending = state
        .pending_update
        .lock()
        .ok()
        .and_then(|mut guard| guard.take());

    let update = match pending {
        Some(u) => u,
        None => build_updater(app)?
            .check()
            .await
            .map_err(|e| e.to_string())?
            .ok_or_else(|| "当前已是最新版本".to_string())?,
    };

    let _ = app.emit_to(
        "settings",
        "update-progress",
        UpdateProgress {
            stage: "downloading".to_string(),
            downloaded: 0,
            total: None,
            percent: 0,
        },
    );

    let mut downloaded: u64 = 0;
    let mut last_emit = Instant::now() - Duration::from_secs(1);
    let mut last_pct: u8 = 0;
    let app_for_chunk = app.clone();
    let app_for_finish = app.clone();

    update
        .download_and_install(
            move |chunk_len, content_length| {
                downloaded = downloaded.saturating_add(chunk_len as u64);
                let pct: u8 = content_length
                    .and_then(|t| {
                        if t > 0 {
                            Some(((downloaded.saturating_mul(100)) / t).min(100) as u8)
                        } else {
                            None
                        }
                    })
                    .unwrap_or(0);

                if last_emit.elapsed() >= Duration::from_millis(50)
                    || pct >= last_pct.saturating_add(2)
                    || pct == 100
                {
                    last_emit = Instant::now();
                    last_pct = pct;
                    let _ = app_for_chunk.emit_to(
                        "settings",
                        "update-progress",
                        UpdateProgress {
                            stage: "downloading".to_string(),
                            downloaded,
                            total: content_length,
                            percent: pct,
                        },
                    );
                }
            },
            move || {
                let _ = app_for_finish.emit_to(
                    "settings",
                    "update-progress",
                    UpdateProgress {
                        stage: "installing".to_string(),
                        downloaded,
                        total: None,
                        percent: 100,
                    },
                );
            },
        )
        .await
        .map_err(|e| e.to_string())?;

    let _ = app.emit_to(
        "settings",
        "update-progress",
        UpdateProgress {
            stage: "restarting".to_string(),
            downloaded: 0,
            total: None,
            percent: 100,
        },
    );

    tokio::time::sleep(Duration::from_millis(150)).await;
    app.restart();
}

pub fn spawn_startup_check(app: AppHandle) {
    tauri::async_runtime::spawn(async move {
        tokio::time::sleep(Duration::from_secs(4)).await;
        let _ = check(&app).await;
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn update_info_serializes_expected_fields() {
        let info = UpdateInfo {
            available: true,
            current_version: "0.1.0".to_string(),
            version: Some("0.1.1".to_string()),
            notes: Some("Release notes".to_string()),
            pub_date: Some("2026-12-09T00:00:00Z".to_string()),
        };
        let json = serde_json::to_value(&info).expect("serialize UpdateInfo");
        assert_eq!(json["available"], true);
        assert_eq!(json["current_version"], "0.1.0");
        assert_eq!(json["version"], "0.1.1");
        assert_eq!(json["notes"], "Release notes");
    }

    #[test]
    fn pick_trimmed_endpoint_prefers_env_then_config() {
        assert_eq!(
            pick_trimmed_endpoint(Some("  https://example.com/a.json "), "https://cfg.test/b.json"),
            Some("https://example.com/a.json".to_string())
        );
        assert_eq!(
            pick_trimmed_endpoint(Some("   "), "  http://127.0.0.1:17890/latest.json "),
            Some("http://127.0.0.1:17890/latest.json".to_string())
        );
        assert_eq!(pick_trimmed_endpoint(None, "   "), None);
    }
}
