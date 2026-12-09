use crate::config::AppConfig;
use crate::overlay;
use std::sync::Arc;
use tauri::image::Image;
use tauri::menu::{CheckMenuItem, Menu, MenuItem, PredefinedMenuItem};
use tauri::tray::TrayIconBuilder;
use tauri::{AppHandle, Emitter, Wry};

pub struct TrayControls {
    action_item: MenuItem<Wry>,
    paused_item: CheckMenuItem<Wry>,
    check_update_item: MenuItem<Wry>,
}

fn action_meta(cfg: &AppConfig) -> (&'static str, bool) {
    if cfg.paused {
        return match cfg.effect_mode.as_str() {
            "rain" => ("触发闪电", false),
            "sakura" | "meadow" | "maple" => ("起风吹叶", false),
            _ => ("清扫积雪", false),
        };
    }
    match cfg.effect_mode.as_str() {
        "snow" => ("清扫积雪", true),
        "rain" => ("触发闪电", true),
        "sakura" | "meadow" | "maple" => ("起风吹叶", true),
        _ => ("清扫积雪", false),
    }
}

impl TrayControls {
    pub fn sync_checks(&self, cfg: &AppConfig) {
        let _ = self.paused_item.set_checked(cfg.paused);
        let (label, enabled) = action_meta(cfg);
        let _ = self.action_item.set_text(label);
        let _ = self.action_item.set_enabled(enabled);
    }

    pub fn set_update_available(&self, version: Option<&str>) {
        let label = match version {
            Some(v) if !v.is_empty() => format!("更新至 v{v}..."),
            _ => "检查更新...".to_string(),
        };
        let _ = self.check_update_item.set_text(label);
    }
}

pub fn setup_tray(app: &AppHandle, initial_cfg: &AppConfig) -> tauri::Result<Arc<TrayControls>> {
    let open_settings_item =
        MenuItem::with_id(app, "open_settings", "打开设置...", true, None::<&str>)?;

    let (action_label, action_enabled) = action_meta(initial_cfg);
    let action_item = MenuItem::with_id(
        app,
        "scene_action",
        action_label,
        action_enabled,
        None::<&str>,
    )?;

    let paused_item = CheckMenuItem::with_id(
        app,
        "toggle_paused",
        "暂停动效",
        true,
        initial_cfg.paused,
        None::<&str>,
    )?;

    let check_update_item =
        MenuItem::with_id(app, "check_update", "检查更新...", true, None::<&str>)?;

    let sep = PredefinedMenuItem::separator(app)?;
    let quit_item = MenuItem::with_id(app, "quit", "退出 WantToType", true, None::<&str>)?;

    let menu = Menu::with_items(
        app,
        &[
            &open_settings_item,
            &action_item,
            &paused_item,
            &check_update_item,
            &sep,
            &quit_item,
        ],
    )?;

    let controls = Arc::new(TrayControls {
        action_item,
        paused_item,
        check_update_item,
    });

    #[cfg(target_os = "macos")]
    let tray_builder = {
        let icon = Image::from_bytes(include_bytes!("../icons/tray.png"))?;
        TrayIconBuilder::with_id("main-tray").icon_templated(icon)
    };

    #[cfg(not(target_os = "macos"))]
    let tray_builder = {
        let icon = Image::from_bytes(include_bytes!("../icons/32x32.png"))?;
        TrayIconBuilder::with_id("main-tray").icon(icon)
    };

    tray_builder
        .tooltip("WantToType")
        .menu(&menu)
        .show_menu_on_left_click(true)
        .on_menu_event(move |app, event| {
            let id = event.id().as_ref();
            match id {
                "open_settings" => {
                    overlay::activate_app_and_focus_settings(app);
                }
                "scene_action" => {
                    let cfg = crate::current_config(app);
                    match cfg.effect_mode.as_str() {
                        "snow" => {
                            let _ = app.emit_to("overlay", "clear-snow", ());
                        }
                        "rain" => {
                            let _ = app.emit_to("overlay", "trigger-lightning", ());
                        }
                        "sakura" | "meadow" | "maple" => {
                            let _ = app.emit_to("overlay", "plant-wind", ());
                        }
                        _ => {}
                    }
                }
                "toggle_paused" => {
                    let mut next = crate::current_config(app);
                    next.paused = !next.paused;
                    let _ = crate::apply_and_broadcast_config(app, next);
                }
                "check_update" => {
                    overlay::activate_app_and_focus_settings(app);
                    let _ = app.emit_to("settings", "trigger-update-check", ());
                }
                "quit" => {
                    app.exit(0);
                }
                _ => {}
            }
        })
        .build(app)?;

    Ok(controls)
}
