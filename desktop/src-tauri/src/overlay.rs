use tauri::{AppHandle, Manager, WebviewWindow};

pub const OVERLAY_HEIGHT: f64 = 150.0;

#[cfg(target_os = "macos")]
mod macos {
    use super::*;
    use objc2::runtime::{AnyObject, Bool};
    use objc2::{class, msg_send, Encode, Encoding};
    use std::sync::{Arc, Mutex};
    use std::time::Duration;

    // Strictly above kCGDockWindowLevel (20) so screen-bottom effects render above Dock content
    // while remaining completely click-through via setIgnoresMouseEvents(YES).
    const OVERLAY_WINDOW_LEVEL: isize = 25;

    #[repr(C)]
    #[derive(Debug, Copy, Clone, PartialEq)]
    pub struct CGPoint {
        pub x: f64,
        pub y: f64,
    }

    #[repr(C)]
    #[derive(Debug, Copy, Clone, PartialEq)]
    pub struct CGSize {
        pub width: f64,
        pub height: f64,
    }

    #[repr(C)]
    #[derive(Debug, Copy, Clone, PartialEq)]
    pub struct CGRect {
        pub origin: CGPoint,
        pub size: CGSize,
    }

    unsafe impl Encode for CGPoint {
        const ENCODING: Encoding = Encoding::Struct("CGPoint", &[f64::ENCODING, f64::ENCODING]);
    }

    unsafe impl Encode for CGSize {
        const ENCODING: Encoding = Encoding::Struct("CGSize", &[f64::ENCODING, f64::ENCODING]);
    }

    unsafe impl Encode for CGRect {
        const ENCODING: Encoding =
            Encoding::Struct("CGRect", &[CGPoint::ENCODING, CGSize::ENCODING]);
    }

    fn target_screen_rect(dock_anchor: &str) -> Option<CGRect> {
        unsafe {
            let mut screen: *mut AnyObject = msg_send![class!(NSScreen), mainScreen];
            if screen.is_null() {
                let screens: *mut AnyObject = msg_send![class!(NSScreen), screens];
                if !screens.is_null() {
                    screen = msg_send![screens, firstObject];
                }
            }
            if screen.is_null() {
                return None;
            }
            let base: CGRect = if dock_anchor == "screen_bottom" {
                msg_send![screen, frame]
            } else {
                msg_send![screen, visibleFrame]
            };
            Some(CGRect {
                origin: CGPoint {
                    x: base.origin.x,
                    y: base.origin.y,
                },
                size: CGSize {
                    width: base.size.width.max(320.0),
                    height: OVERLAY_HEIGHT,
                },
            })
        }
    }

    pub fn configure_and_show(window: &WebviewWindow, dock_anchor: &str) {
        let _ = window.set_ignore_cursor_events(true);
        let Ok(raw_win) = window.ns_window() else {
            return;
        };
        let ns_win = raw_win as *mut AnyObject;
        if ns_win.is_null() {
            return;
        }

        unsafe {
            let clear_color: *mut AnyObject = msg_send![class!(NSColor), clearColor];
            let _: () = msg_send![ns_win, setOpaque: Bool::NO];
            let _: () = msg_send![ns_win, setBackgroundColor: clear_color];
            let _: () = msg_send![ns_win, setHasShadow: Bool::NO];
            let _: () = msg_send![ns_win, setIgnoresMouseEvents: Bool::YES];
            let _: () = msg_send![ns_win, setLevel: OVERLAY_WINDOW_LEVEL];
            // CanJoinAllSpaces (1<<0) | Stationary (1<<4) | IgnoresCycle (1<<6) | FullScreenAuxiliary (1<<8)
            let behavior: usize = (1 << 0) | (1 << 4) | (1 << 6) | (1 << 8);
            let _: () = msg_send![ns_win, setCollectionBehavior: behavior];

            if let Some(frame) = target_screen_rect(dock_anchor) {
                let _: () = msg_send![ns_win, setFrame: frame, display: Bool::YES];
            }
            let _: () = msg_send![ns_win, orderFrontRegardless];
        }
    }

    pub fn position_overlay(window: &WebviewWindow, dock_anchor: &str) {
        let Ok(raw_win) = window.ns_window() else {
            return;
        };
        let ns_win = raw_win as *mut AnyObject;
        if ns_win.is_null() {
            return;
        }
        if let Some(frame) = target_screen_rect(dock_anchor) {
            unsafe {
                let _: () = msg_send![ns_win, setLevel: OVERLAY_WINDOW_LEVEL];
                let _: () = msg_send![ns_win, setFrame: frame, display: Bool::YES];
                let _: () = msg_send![ns_win, orderFrontRegardless];
            }
        }
    }

    pub fn activate_app_and_focus_settings(app: &AppHandle) {
        if let Some(win) = app.get_webview_window("settings") {
            let _ = win.unminimize();
            let _ = win.show();
            let _ = win.set_focus();
        }
        unsafe {
            let ns_app: *mut AnyObject = msg_send![class!(NSApplication), sharedApplication];
            if !ns_app.is_null() {
                let _: () = msg_send![ns_app, activateIgnoringOtherApps: Bool::YES];
            }
        }
    }

    pub fn start_screen_watcher(app: AppHandle, anchor_state: Arc<Mutex<String>>) {
        std::thread::spawn(move || {
            let last_rect = Arc::new(Mutex::new(None::<CGRect>));
            loop {
                std::thread::sleep(Duration::from_secs(2));
                let anchor = anchor_state
                    .lock()
                    .map(|g| g.clone())
                    .unwrap_or_else(|_| "above_dock".to_string());
                let app_handle = app.clone();
                let last_rect_clone = last_rect.clone();
                let _ = app.run_on_main_thread(move || {
                    if let Some(frame) = target_screen_rect(&anchor) {
                        let mut guard = match last_rect_clone.lock() {
                            Ok(g) => g,
                            Err(_) => return,
                        };
                        let changed = match *guard {
                            Some(prev) => prev != frame,
                            None => true,
                        };
                        if changed {
                            if let Some(win) = app_handle.get_webview_window("overlay") {
                                position_overlay(&win, &anchor);
                            }
                            *guard = Some(frame);
                        }
                    }
                });
            }
        });
    }
}

#[cfg(not(target_os = "macos"))]
mod macos {
    use super::*;
    use std::sync::{Arc, Mutex};
    use std::time::Duration;

    fn target_physical_rect(window: &WebviewWindow, dock_anchor: &str) -> Option<(i32, i32, u32, u32)> {
        let monitor = window
            .primary_monitor()
            .ok()
            .flatten()
            .or_else(|| window.current_monitor().ok().flatten())?;
        let scale = monitor.scale_factor();
        let h = (OVERLAY_HEIGHT * scale).round().max(1.0) as u32;

        if dock_anchor == "screen_bottom" {
            let pos = monitor.position();
            let size = monitor.size();
            let x = pos.x;
            let w = size.width.max(320);
            let y = pos.y + size.height as i32 - h as i32;
            Some((x, y, w, h))
        } else {
            let work = monitor.work_area();
            let x = work.position.x;
            let w = work.size.width.max(320);
            let y = work.position.y + work.size.height as i32 - h as i32;
            Some((x, y, w, h))
        }
    }

    pub fn position_overlay(window: &WebviewWindow, dock_anchor: &str) {
        if let Some((x, y, w, h)) = target_physical_rect(window, dock_anchor) {
            let _ = window.set_size(tauri::PhysicalSize::new(w, h));
            let _ = window.set_position(tauri::PhysicalPosition::new(x, y));
        }
        let _ = window.set_always_on_top(true);
        let _ = window.set_ignore_cursor_events(true);
    }

    pub fn configure_and_show(window: &WebviewWindow, dock_anchor: &str) {
        position_overlay(window, dock_anchor);
        let _ = window.show();
    }

    pub fn activate_app_and_focus_settings(app: &AppHandle) {
        if let Some(win) = app.get_webview_window("settings") {
            let _ = win.unminimize();
            let _ = win.show();
            let _ = win.set_focus();
        }
    }

    pub fn start_screen_watcher(app: AppHandle, anchor_state: Arc<Mutex<String>>) {
        std::thread::spawn(move || {
            let last_rect = Arc::new(Mutex::new(None::<(i32, i32, u32, u32)>));
            loop {
                std::thread::sleep(Duration::from_secs(2));
                let anchor = anchor_state
                    .lock()
                    .map(|g| g.clone())
                    .unwrap_or_else(|_| "above_dock".to_string());
                let app_handle = app.clone();
                let last_rect_clone = last_rect.clone();
                let _ = app.run_on_main_thread(move || {
                    if let Some(win) = app_handle.get_webview_window("overlay") {
                        if let Some(rect) = target_physical_rect(&win, &anchor) {
                            let mut guard = match last_rect_clone.lock() {
                                Ok(g) => g,
                                Err(_) => return,
                            };
                            if *guard != Some(rect) {
                                position_overlay(&win, &anchor);
                                *guard = Some(rect);
                            }
                        }
                    }
                });
            }
        });
    }
}

pub use macos::{
    activate_app_and_focus_settings, configure_and_show, position_overlay, start_screen_watcher,
};
