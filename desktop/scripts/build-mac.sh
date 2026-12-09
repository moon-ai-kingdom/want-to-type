#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DESKTOP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
APP_VERSION="$(node -e "const fs=require('fs');const c=JSON.parse(fs.readFileSync('$DESKTOP_DIR/src-tauri/tauri.conf.json','utf8'));process.stdout.write(c.version || '0.1.0');")"
APP_PATH="$DESKTOP_DIR/src-tauri/target/release/bundle/macos/WantToType.app"
DMG_DIR="$DESKTOP_DIR/src-tauri/target/release/bundle/dmg"
DMG_PATH="$DMG_DIR/WantToType_${APP_VERSION}_aarch64.dmg"

cd "$DESKTOP_DIR"

if [ -z "${TAURI_SIGNING_PRIVATE_KEY:-}" ] && [ -f "$HOME/.tauri/wanttotype.key" ]; then
  export TAURI_SIGNING_PRIVATE_KEY="$(cat "$HOME/.tauri/wanttotype.key")"
  export TAURI_SIGNING_PRIVATE_KEY_PASSWORD="${TAURI_SIGNING_PRIVATE_KEY_PASSWORD:-}"
fi

IDENTITY="$(security find-identity -v -p codesigning 2>/dev/null | awk -F'"' '/Developer ID Application/ { print $2; exit }')"
if [ -z "$IDENTITY" ]; then
  IDENTITY="$(security find-identity -v -p codesigning 2>/dev/null | awk -F'"' '/Apple Development/ { print $2; exit }')"
fi

if [ -n "$IDENTITY" ]; then
  echo "Signing WantToType.app (v$APP_VERSION) with identity: $IDENTITY"
  export APPLE_SIGNING_IDENTITY="$IDENTITY"
  npx tauri build
else
  echo "No Apple signing certificate found; building v$APP_VERSION with bound ad-hoc identifier com.wanttotype.desktop"
  npx tauri build --bundles app
  codesign --force --deep --sign - --identifier com.wanttotype.desktop "$APP_PATH"
  mkdir -p "$DMG_DIR"
  rm -f "$DMG_PATH"
  hdiutil create -volname "WantToType" -srcfolder "$APP_PATH" -ov -format UDZO "$DMG_PATH"
fi

echo "Verifying code signature..."
codesign --verify --deep --strict --verbose=2 "$APP_PATH"
codesign -dvv --requirements - "$APP_PATH" 2>&1

MACOS_BUNDLE_DIR="$DESKTOP_DIR/src-tauri/target/release/bundle/macos"
for f in "$MACOS_BUNDLE_DIR"/*.app.tar.gz "$MACOS_BUNDLE_DIR"/*.app.tar.gz.sig; do
  if [ -e "$f" ]; then
    echo "Updater artifact: $f"
  fi
done
