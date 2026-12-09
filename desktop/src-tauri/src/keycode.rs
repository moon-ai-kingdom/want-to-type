/// Maps macOS ANSI hardware virtual keycodes to a normalized horizontal
/// keyboard coordinate in [0.0, 1.0], matching `physicalKeyX` in client.js.
#[allow(dead_code)]
pub fn macos_keycode_to_x(keycode: i64) -> Option<f64> {
    if keycode == 49 {
        // Space
        return Some(0.5);
    }
    if keycode == 51 {
        // Backspace / Delete
        return Some(0.97);
    }
    if keycode == 36 {
        // Return
        return Some(0.94);
    }

    // Row 0 (offset 0.0): ` 1 2 3 4 5 6 7 8 9 0 - =
    const ROW0: [i64; 13] = [50, 18, 19, 20, 21, 23, 22, 26, 28, 25, 29, 27, 24];
    // Row 1 (offset 0.7): Q W E R T Y U I O P [ ] \
    const ROW1: [i64; 13] = [12, 13, 14, 15, 17, 16, 32, 34, 31, 35, 33, 30, 42];
    // Row 2 (offset 1.0): A S D F G H J K L ; '
    const ROW2: [i64; 11] = [0, 1, 2, 3, 5, 4, 38, 40, 37, 41, 39];
    // Row 3 (offset 1.5): Z X C V B N M , . /
    const ROW3: [i64; 10] = [6, 7, 8, 9, 11, 45, 46, 43, 47, 44];

    if let Some(col) = ROW0.iter().position(|&k| k == keycode) {
        return Some((col as f64 + 0.0 + 0.5) / 14.0);
    }
    if let Some(col) = ROW1.iter().position(|&k| k == keycode) {
        return Some((col as f64 + 0.7 + 0.5) / 14.0);
    }
    if let Some(col) = ROW2.iter().position(|&k| k == keycode) {
        return Some((col as f64 + 1.0 + 0.5) / 14.0);
    }
    if let Some(col) = ROW3.iter().position(|&k| k == keycode) {
        return Some((col as f64 + 1.5 + 0.5) / 14.0);
    }

    None
}

/// Maps Windows ANSI virtual-key codes (`VK_*`) to the same normalized horizontal
/// keyboard coordinate in [0.0, 1.0].
#[allow(dead_code)]
pub fn windows_vk_to_x(vk: u32) -> Option<f64> {
    if vk == 0x20 {
        // Space
        return Some(0.5);
    }
    if vk == 0x08 {
        // Backspace
        return Some(0.97);
    }
    if vk == 0x0D {
        // Return
        return Some(0.94);
    }

    // Row 0 (offset 0.0): ` 1 2 3 4 5 6 7 8 9 0 - =
    const ROW0: [u32; 13] = [
        0xC0, 0x31, 0x32, 0x33, 0x34, 0x35, 0x36, 0x37, 0x38, 0x39, 0x30, 0xBD, 0xBB,
    ];
    // Row 1 (offset 0.7): Q W E R T Y U I O P [ ] \
    const ROW1: [u32; 13] = [
        0x51, 0x57, 0x45, 0x52, 0x54, 0x59, 0x55, 0x49, 0x4F, 0x50, 0xDB, 0xDD, 0xDC,
    ];
    // Row 2 (offset 1.0): A S D F G H J K L ; '
    const ROW2: [u32; 11] = [
        0x41, 0x53, 0x44, 0x46, 0x47, 0x48, 0x4A, 0x4B, 0x4C, 0xBA, 0xDE,
    ];
    // Row 3 (offset 1.5): Z X C V B N M , . /
    const ROW3: [u32; 10] = [0x5A, 0x58, 0x43, 0x56, 0x42, 0x4E, 0x4D, 0xBC, 0xBE, 0xBF];

    if let Some(col) = ROW0.iter().position(|&k| k == vk) {
        return Some((col as f64 + 0.0 + 0.5) / 14.0);
    }
    if let Some(col) = ROW1.iter().position(|&k| k == vk) {
        return Some((col as f64 + 0.7 + 0.5) / 14.0);
    }
    if let Some(col) = ROW2.iter().position(|&k| k == vk) {
        return Some((col as f64 + 1.0 + 0.5) / 14.0);
    }
    if let Some(col) = ROW3.iter().position(|&k| k == vk) {
        return Some((col as f64 + 1.5 + 0.5) / 14.0);
    }

    None
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn maps_special_and_row_keys() {
        assert_eq!(macos_keycode_to_x(49), Some(0.5));
        assert_eq!(macos_keycode_to_x(51), Some(0.97));
        assert_eq!(macos_keycode_to_x(36), Some(0.94));

        // 'A' is keycode 0, row 2 col 0 -> (0 + 1.0 + 0.5) / 14
        let ax = macos_keycode_to_x(0).unwrap();
        assert!((ax - 1.5 / 14.0).abs() < 1e-6);

        // 'P' is keycode 35, row 1 col 9 -> (9 + 0.7 + 0.5) / 14
        let px = macos_keycode_to_x(35).unwrap();
        assert!((px - 10.2 / 14.0).abs() < 1e-6);
        assert!(ax < px);
    }

    #[test]
    fn ignores_modifiers_and_unknown_codes() {
        assert_eq!(macos_keycode_to_x(55), None); // Command
        assert_eq!(macos_keycode_to_x(56), None); // Shift
        assert_eq!(macos_keycode_to_x(-1), None);
        assert_eq!(macos_keycode_to_x(999), None);
    }

    #[test]
    fn maps_windows_virtual_keys() {
        assert_eq!(windows_vk_to_x(0x20), Some(0.5)); // Space
        assert_eq!(windows_vk_to_x(0x08), Some(0.97)); // Backspace
        assert_eq!(windows_vk_to_x(0x0D), Some(0.94)); // Return

        let ax = windows_vk_to_x(0x41).unwrap(); // 'A'
        assert!((ax - 1.5 / 14.0).abs() < 1e-6);

        let px = windows_vk_to_x(0x50).unwrap(); // 'P'
        assert!((px - 10.2 / 14.0).abs() < 1e-6);
        assert!(ax < px);

        assert_eq!(windows_vk_to_x(0x10), None); // VK_SHIFT
        assert_eq!(windows_vk_to_x(0x11), None); // VK_CONTROL
        assert_eq!(windows_vk_to_x(0xFFFF), None);
    }
}
