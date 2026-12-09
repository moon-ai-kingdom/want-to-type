use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::Arc;
use tauri::{AppHandle, Emitter};

#[derive(Clone)]
pub struct ListenerState {
    pub active: Arc<AtomicBool>,
}

impl ListenerState {
    pub fn new() -> Self {
        Self {
            active: Arc::new(AtomicBool::new(false)),
        }
    }

    pub fn is_active(&self) -> bool {
        self.active.load(Ordering::Relaxed)
    }
}

#[cfg(target_os = "macos")]
mod macos {
    use super::*;
    use crate::keycode::macos_keycode_to_x;
    use std::ffi::c_void;
    use std::time::{Duration, Instant};

    type CGEventTapProxy = *mut c_void;
    type CGEventRef = *mut c_void;
    type CFMachPortRef = *mut c_void;
    type CFRunLoopSourceRef = *mut c_void;
    type CFRunLoopRef = *mut c_void;
    type CFStringRef = *const c_void;

    type CGEventTapCallBack = extern "C" fn(
        proxy: CGEventTapProxy,
        event_type: u32,
        event: CGEventRef,
        user_info: *mut c_void,
    ) -> CGEventRef;

    const K_CG_SESSION_EVENT_TAP: u32 = 1;
    const K_CG_HEAD_INSERT_EVENT_TAP: u32 = 0;
    const K_CG_EVENT_TAP_OPTION_LISTEN_ONLY: u32 = 1;
    const K_CG_EVENT_KEY_DOWN: u32 = 10;
    const K_CG_EVENT_TAP_DISABLED_BY_TIMEOUT: u32 = 0xFFFFFFFE;
    const K_CG_EVENT_TAP_DISABLED_BY_USER_INPUT: u32 = 0xFFFFFFFF;
    const K_CG_EVENT_SOURCE_AUTOREPEAT: u32 = 8;
    const K_CG_KEYBOARD_EVENT_KEYCODE: u32 = 9;

    #[link(name = "CoreGraphics", kind = "framework")]
    extern "C" {
        fn CGPreflightListenEventAccess() -> bool;
        fn CGRequestListenEventAccess() -> bool;
        fn CGEventTapCreate(
            tap: u32,
            place: u32,
            options: u32,
            events_of_interest: u64,
            callback: CGEventTapCallBack,
            user_info: *mut c_void,
        ) -> CFMachPortRef;
        fn CGEventTapEnable(tap: CFMachPortRef, enable: bool);
        fn CGEventGetIntegerValueField(event: CGEventRef, field: u32) -> i64;
    }

    #[link(name = "CoreFoundation", kind = "framework")]
    extern "C" {
        static kCFRunLoopCommonModes: CFStringRef;
        fn CFMachPortCreateRunLoopSource(
            allocator: *const c_void,
            port: CFMachPortRef,
            order: isize,
        ) -> CFRunLoopSourceRef;
        fn CFRunLoopGetCurrent() -> CFRunLoopRef;
        fn CFRunLoopAddSource(
            rl: CFRunLoopRef,
            source: CFRunLoopSourceRef,
            mode: CFStringRef,
        );
        fn CFRunLoopRun();
        fn CFRelease(cf: *const c_void);
    }

    struct TapContext {
        app: AppHandle,
        tap: CFMachPortRef,
        last_emit: Option<(Instant, f64)>,
    }

    extern "C" fn event_callback(
        _proxy: CGEventTapProxy,
        event_type: u32,
        event: CGEventRef,
        user_info: *mut c_void,
    ) -> CGEventRef {
        if user_info.is_null() {
            return event;
        }
        let ctx = unsafe { &mut *(user_info as *mut TapContext) };

        if event_type == K_CG_EVENT_TAP_DISABLED_BY_TIMEOUT
            || event_type == K_CG_EVENT_TAP_DISABLED_BY_USER_INPUT
        {
            if !ctx.tap.is_null() {
                unsafe { CGEventTapEnable(ctx.tap, true) };
            }
            return event;
        }

        if event_type != K_CG_EVENT_KEY_DOWN || event.is_null() {
            return event;
        }

        let autorepeat = unsafe { CGEventGetIntegerValueField(event, K_CG_EVENT_SOURCE_AUTOREPEAT) };
        if autorepeat != 0 {
            return event;
        }

        let keycode = unsafe { CGEventGetIntegerValueField(event, K_CG_KEYBOARD_EVENT_KEYCODE) };
        if let Some(x) = macos_keycode_to_x(keycode) {
            let now = Instant::now();
            let should_emit = match ctx.last_emit {
                Some((prev_t, prev_x)) => {
                    now.duration_since(prev_t) >= Duration::from_millis(14)
                        || (x - prev_x).abs() > 0.08
                }
                None => true,
            };
            if should_emit {
                ctx.last_emit = Some((now, x));
                let _ = ctx.app.emit_to("overlay", "key-hit", x);
            }
        }

        event
    }

    pub fn has_permission() -> bool {
        unsafe { CGPreflightListenEventAccess() }
    }

    pub fn open_settings() {
        if !has_permission() {
            unsafe {
                let _ = CGRequestListenEventAccess();
            }
        }
        let _ = std::process::Command::new("open")
            .arg("x-apple.systempreferences:com.apple.preference.security?Privacy_ListenEvent")
            .spawn();
    }

    pub fn start(app: AppHandle, state: ListenerState, on_activated: Box<dyn Fn() + Send>) {
        std::thread::spawn(move || {
            if !has_permission() {
                unsafe {
                    let _ = CGRequestListenEventAccess();
                }
            }

            loop {
                let ctx_box = Box::new(TapContext {
                    app: app.clone(),
                    tap: std::ptr::null_mut(),
                    last_emit: None,
                });
                let ctx_ptr = Box::into_raw(ctx_box);
                let mask = 1u64 << K_CG_EVENT_KEY_DOWN;
                let tap = unsafe {
                    CGEventTapCreate(
                        K_CG_SESSION_EVENT_TAP,
                        K_CG_HEAD_INSERT_EVENT_TAP,
                        K_CG_EVENT_TAP_OPTION_LISTEN_ONLY,
                        mask,
                        event_callback,
                        ctx_ptr as *mut c_void,
                    )
                };

                if !tap.is_null() {
                    unsafe {
                        (*ctx_ptr).tap = tap;
                        let source = CFMachPortCreateRunLoopSource(std::ptr::null(), tap, 0);
                        if !source.is_null() {
                            let rl = CFRunLoopGetCurrent();
                            CFRunLoopAddSource(rl, source, kCFRunLoopCommonModes);
                            CGEventTapEnable(tap, true);
                            state.active.store(true, Ordering::Relaxed);
                            on_activated();
                            CFRunLoopRun();
                            CFRelease(source as *const c_void);
                        }
                        CFRelease(tap as *const c_void);
                        drop(Box::from_raw(ctx_ptr));
                    }
                    state.active.store(false, Ordering::Relaxed);
                } else {
                    unsafe { drop(Box::from_raw(ctx_ptr)) };
                }

                std::thread::sleep(Duration::from_secs(2));
            }
        });
    }
}

#[cfg(target_os = "windows")]
mod macos {
    use super::*;
    use crate::keycode::windows_vk_to_x;
    use std::ffi::c_void;
    use std::sync::mpsc::{self, SyncSender};
    use std::sync::OnceLock;
    use std::time::{Duration, Instant};

    type Hhook = *mut c_void;
    type Hinstance = *mut c_void;
    type Hwnd = *mut c_void;
    type Wparam = usize;
    type Lparam = isize;
    type Lresult = isize;
    type HookProc = unsafe extern "system" fn(i32, Wparam, Lparam) -> Lresult;

    const WH_KEYBOARD_LL: i32 = 13;
    const WM_KEYDOWN: usize = 0x0100;
    const WM_SYSKEYDOWN: usize = 0x0104;

    #[repr(C)]
    struct KbdLlHookStruct {
        vk_code: u32,
        scan_code: u32,
        flags: u32,
        time: u32,
        dw_extra_info: usize,
    }

    #[repr(C)]
    struct Point {
        x: i32,
        y: i32,
    }

    #[repr(C)]
    struct Msg {
        hwnd: Hwnd,
        message: u32,
        w_param: Wparam,
        l_param: Lparam,
        time: u32,
        pt: Point,
        l_private: u32,
    }

    #[link(name = "user32")]
    extern "system" {
        fn SetWindowsHookExW(
            id_hook: i32,
            lpfn: HookProc,
            hmod: Hinstance,
            dw_thread_id: u32,
        ) -> Hhook;
        fn CallNextHookEx(hhk: Hhook, n_code: i32, w_param: Wparam, l_param: Lparam) -> Lresult;
        fn GetMessageW(lp_msg: *mut Msg, h_wnd: Hwnd, w_msg_filter_min: u32, w_msg_filter_max: u32) -> i32;
        fn UnhookWindowsHookEx(hhk: Hhook) -> i32;
    }

    static KEY_TX: OnceLock<SyncSender<f64>> = OnceLock::new();

    unsafe extern "system" fn hook_proc(code: i32, w_param: Wparam, l_param: Lparam) -> Lresult {
        if code >= 0 && (w_param == WM_KEYDOWN || w_param == WM_SYSKEYDOWN) && l_param != 0 {
            let kb = &*(l_param as *const KbdLlHookStruct);
            if let Some(x) = windows_vk_to_x(kb.vk_code) {
                if let Some(tx) = KEY_TX.get() {
                    let _ = tx.try_send(x);
                }
            }
        }
        CallNextHookEx(std::ptr::null_mut(), code, w_param, l_param)
    }

    pub fn has_permission() -> bool {
        true
    }

    pub fn open_settings() {}

    pub fn start(app: AppHandle, state: ListenerState, on_activated: Box<dyn Fn() + Send>) {
        let (tx, rx) = mpsc::sync_channel::<f64>(64);
        let _ = KEY_TX.set(tx);

        let app_emit = app.clone();
        std::thread::spawn(move || {
            let mut last_emit: Option<(Instant, f64)> = None;
            while let Ok(x) = rx.recv() {
                let now = Instant::now();
                let should_emit = match last_emit {
                    Some((prev_t, prev_x)) => {
                        now.duration_since(prev_t) >= Duration::from_millis(14)
                            || (x - prev_x).abs() > 0.08
                    }
                    None => true,
                };
                if should_emit {
                    last_emit = Some((now, x));
                    let _ = app_emit.emit_to("overlay", "key-hit", x);
                }
            }
        });

        std::thread::spawn(move || unsafe {
            let hook = SetWindowsHookExW(WH_KEYBOARD_LL, hook_proc, std::ptr::null_mut(), 0);
            if hook.is_null() {
                return;
            }
            state.active.store(true, Ordering::Relaxed);
            on_activated();

            let mut msg: Msg = std::mem::zeroed();
            while GetMessageW(&mut msg, std::ptr::null_mut(), 0, 0) > 0 {}

            let _ = UnhookWindowsHookEx(hook);
            state.active.store(false, Ordering::Relaxed);
        });
    }
}

#[cfg(not(any(target_os = "macos", target_os = "windows")))]
mod macos {
    use super::*;

    pub fn has_permission() -> bool {
        false
    }

    pub fn open_settings() {}

    pub fn start(_app: AppHandle, _state: ListenerState, _on_activated: Box<dyn Fn() + Send>) {}
}

pub use macos::{has_permission, open_settings, start};
