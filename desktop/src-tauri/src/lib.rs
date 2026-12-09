mod config;
mod key_listener;
mod keycode;
mod overlay;
mod tray;
mod updater;

use config::{load_config, save_config, AppConfig};
use key_listener::ListenerState;
use std::sync::atomic::AtomicBool;
use std::sync::{Arc, Mutex};
use tauri::{AppHandle, Emitter, Manager, State, WindowEvent};
use tray::TrayControls;

pub struct AppState {
    pub config: Arc<Mutex<AppConfig>>,
    pub anchor: Arc<Mutex<String>>,
    pub listener: ListenerState,
    pub tray: Mutex<Option<Arc<TrayControls>>>,
    pub pending_update: Mutex<Option<tauri_plugin_updater::Update>>,
    pub updating: AtomicBool,
}

pub fn current_config(app: &AppHandle) -> AppConfig {
    app.state::<AppState>()
        .config
        .lock()
        .map(|g| g.clone())
        .unwrap_or_default()
}

pub fn apply_and_broadcast_config(app: &AppHandle, mut next_cfg: AppConfig) -> AppConfig {
    next_cfg.sanitize();
    let state = app.state::<AppState>();
    let mut anchor_changed = false;

    if let Ok(mut guard) = state.config.lock() {
        anchor_changed = guard.dock_anchor != next_cfg.dock_anchor;
        *guard = next_cfg.clone();
    }

    if anchor_changed {
        if let Ok(mut anchor_guard) = state.anchor.lock() {
            *anchor_guard = next_cfg.dock_anchor.clone();
        }
        if let Some(win) = app.get_webview_window("overlay") {
            overlay::position_overlay(&win, &next_cfg.dock_anchor);
        }
    }

    if let Ok(tray_guard) = state.tray.lock() {
        if let Some(controls) = tray_guard.as_ref() {
            controls.sync_checks(&next_cfg);
        }
    }

    save_config(app, &next_cfg);
    let _ = app.emit_to("overlay", "config-changed", &next_cfg);
    let _ = app.emit_to("settings", "config-changed", &next_cfg);
    next_cfg
}

#[tauri::command]
fn get_config(state: State<AppState>) -> AppConfig {
    state.config.lock().map(|g| g.clone()).unwrap_or_default()
}

#[tauri::command]
fn set_config(app: AppHandle, config: AppConfig) -> AppConfig {
    apply_and_broadcast_config(&app, config)
}

#[tauri::command]
fn get_permission_status(state: State<AppState>) -> bool {
    state.listener.is_active() || key_listener::has_permission()
}

#[tauri::command]
fn open_input_monitoring() {
    key_listener::open_settings();
}

#[tauri::command]
fn trigger_demo_typing(app: AppHandle) {
    let _ = app.emit_to("overlay", "demo-typing", ());
}

#[tauri::command]
fn trigger_clear_snow(app: AppHandle) {
    let _ = app.emit_to("overlay", "clear-snow", ());
}

#[tauri::command]
fn trigger_lightning(app: AppHandle) {
    let _ = app.emit_to("overlay", "trigger-lightning", ());
}

#[tauri::command]
fn trigger_plant_wind(app: AppHandle) {
    let _ = app.emit_to("overlay", "plant-wind", ());
}

#[tauri::command]
fn trigger_plant_regrow(app: AppHandle) {
    let _ = app.emit_to("overlay", "plant-regrow", ());
}

#[tauri::command]
fn get_app_version(app: AppHandle) -> String {
    app.package_info().version.to_string()
}

#[tauri::command]
async fn check_for_update(app: AppHandle) -> Result<updater::UpdateInfo, String> {
    updater::check(&app).await
}

#[tauri::command]
async fn install_update(app: AppHandle) -> Result<(), String> {
    updater::install(&app).await
}

#[tauri::command]
fn quit_app(app: AppHandle) {
    app.exit(0);
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let app = tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![
            get_config,
            set_config,
            get_permission_status,
            open_input_monitoring,
            trigger_demo_typing,
            trigger_clear_snow,
            trigger_lightning,
            trigger_plant_wind,
            trigger_plant_regrow,
            get_app_version,
            check_for_update,
            install_update,
            quit_app,
        ])
        .on_window_event(|window, event| {
            if window.label() == "settings" {
                if let WindowEvent::CloseRequested { api, .. } = event {
                    api.prevent_close();
                    let _ = window.hide();
                }
            }
        })
        .setup(|app| {
            #[cfg(target_os = "macos")]
            app.set_activation_policy(tauri::ActivationPolicy::Accessory);

            let app_handle = app.handle();
            let initial_cfg = load_config(app_handle);
            let config_state = Arc::new(Mutex::new(initial_cfg.clone()));
            let anchor_state = Arc::new(Mutex::new(initial_cfg.dock_anchor.clone()));
            let listener_state = ListenerState::new();

            let controls = tray::setup_tray(app_handle, &initial_cfg)?;

            app.manage(AppState {
                config: config_state,
                anchor: anchor_state.clone(),
                listener: listener_state.clone(),
                tray: Mutex::new(Some(controls.clone())),
                pending_update: Mutex::new(None),
                updating: AtomicBool::new(false),
            });

            if let Some(win) = app.get_webview_window("overlay") {
                overlay::configure_and_show(&win, &initial_cfg.dock_anchor);
            }

            let app_for_perm = app_handle.clone();
            key_listener::start(
                app_handle.clone(),
                listener_state,
                Box::new(move || {
                    let app_inner = app_for_perm.clone();
                    let _ = app_for_perm.run_on_main_thread(move || {
                        let _ = app_inner.emit_to("settings", "permission-changed", true);
                    });
                }),
            );

            overlay::start_screen_watcher(app_handle.clone(), anchor_state);
            overlay::activate_app_and_focus_settings(app_handle);
            updater::spawn_startup_check(app_handle.clone());

            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building WantToType");

    app.run(|app_handle, event| {
        #[cfg(target_os = "macos")]
        if let tauri::RunEvent::Reopen { .. } = event {
            overlay::activate_app_and_focus_settings(app_handle);
        }
    });
}
