use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

pub const VALID_EFFECT_MODES: [&str; 12] = [
    "snow",
    "rain",
    "sakura",
    "meadow",
    "maple",
    "glowLine",
    "whaleGirl",
    "buddies",
    "whale",
    "flow",
    "matrix",
    "none",
];

pub const VALID_ANCHORS: [&str; 2] = ["above_dock", "screen_bottom"];
pub const VALID_RAIN_INTENSITIES: [&str; 2] = ["drizzle", "storm"];

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(default)]
pub struct AppConfig {
    pub effect_mode: String,
    pub dock_anchor: String,
    pub rain_intensity: String,
    pub paused: bool,
    pub update_endpoint: String,
}

impl Default for AppConfig {
    fn default() -> Self {
        Self {
            effect_mode: "snow".to_string(),
            dock_anchor: "above_dock".to_string(),
            rain_intensity: "drizzle".to_string(),
            paused: false,
            update_endpoint: String::new(),
        }
    }
}

impl AppConfig {
    pub fn sanitize(&mut self) {
        if !VALID_EFFECT_MODES.contains(&self.effect_mode.as_str()) {
            self.effect_mode = "snow".to_string();
        }
        if !VALID_ANCHORS.contains(&self.dock_anchor.as_str()) {
            self.dock_anchor = "above_dock".to_string();
        }
        if !VALID_RAIN_INTENSITIES.contains(&self.rain_intensity.as_str()) {
            self.rain_intensity = "drizzle".to_string();
        }
        self.update_endpoint = self.update_endpoint.trim().to_string();
    }
}

pub fn config_path(app: &AppHandle) -> Option<PathBuf> {
    app.path()
        .app_config_dir()
        .ok()
        .map(|dir| dir.join("config.json"))
}

pub fn load_config(app: &AppHandle) -> AppConfig {
    let Some(path) = config_path(app) else {
        return AppConfig::default();
    };
    load_config_from(&path)
}

pub fn save_config(app: &AppHandle, config: &AppConfig) {
    if let Some(path) = config_path(app) {
        let _ = save_config_to(&path, config);
    }
}

pub fn load_config_from(path: &std::path::Path) -> AppConfig {
    let mut cfg: AppConfig = match fs::read_to_string(path) {
        Ok(raw) => serde_json::from_str(&raw).unwrap_or_default(),
        Err(_) => AppConfig::default(),
    };
    cfg.sanitize();
    cfg
}

pub fn save_config_to(path: &std::path::Path, config: &AppConfig) -> std::io::Result<()> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent)?;
    }
    let json = serde_json::to_string_pretty(config)?;
    fs::write(path, json)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn default_config_matches_expected_presets() {
        let cfg = AppConfig::default();
        assert_eq!(cfg.effect_mode, "snow");
        assert_eq!(cfg.dock_anchor, "above_dock");
        assert_eq!(cfg.rain_intensity, "drizzle");
        assert!(!cfg.paused);
    }

    #[test]
    fn sanitize_clamps_invalid_values() {
        let mut cfg = AppConfig {
            effect_mode: "invalid_mode".to_string(),
            dock_anchor: "bad_anchor".to_string(),
            rain_intensity: "monsoon".to_string(),
            paused: true,
            update_endpoint: "  http://127.0.0.1:17890/latest.json  ".to_string(),
        };
        cfg.sanitize();
        assert_eq!(cfg.effect_mode, "snow");
        assert_eq!(cfg.dock_anchor, "above_dock");
        assert_eq!(cfg.rain_intensity, "drizzle");
        assert!(cfg.paused);
        assert_eq!(cfg.update_endpoint, "http://127.0.0.1:17890/latest.json");
    }

    #[test]
    fn all_new_ambient_and_glow_modes_are_valid() {
        for mode in ["snow", "rain", "sakura", "meadow", "maple", "glowLine"] {
            let mut cfg = AppConfig {
                effect_mode: mode.to_string(),
                rain_intensity: "storm".to_string(),
                ..Default::default()
            };
            cfg.sanitize();
            assert_eq!(cfg.effect_mode, mode);
            assert_eq!(cfg.rain_intensity, "storm");
        }
    }

    #[test]
    fn config_roundtrip_and_legacy_fallback_work() {
        let dir = std::env::temp_dir().join("want_to_type_cfg_test_v3");
        let path = dir.join("config.json");
        let _ = fs::remove_file(&path);

        let cfg = AppConfig {
            effect_mode: "rain".to_string(),
            dock_anchor: "screen_bottom".to_string(),
            rain_intensity: "storm".to_string(),
            paused: true,
            update_endpoint: String::new(),
        };
        save_config_to(&path, &cfg).expect("save config");
        let loaded = load_config_from(&path);
        assert_eq!(loaded, cfg);

        fs::write(&path, r#"{"effect_mode":"glowLine","dock_anchor":"screen_bottom"}"#).unwrap();
        let legacy = load_config_from(&path);
        assert_eq!(legacy.effect_mode, "glowLine");
        assert_eq!(legacy.rain_intensity, "drizzle");
        assert_eq!(legacy.dock_anchor, "screen_bottom");
        assert_eq!(legacy.update_endpoint, "");

        let _ = fs::remove_dir_all(&dir);
    }
}
