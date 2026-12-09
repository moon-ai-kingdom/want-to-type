#!/usr/bin/env bash
set -euo pipefail

TARGET_VERSION="${1:-0.1.1}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DESKTOP_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
TAURI_CONF="$DESKTOP_DIR/src-tauri/tauri.conf.json"
CARGO_TOML="$DESKTOP_DIR/src-tauri/Cargo.toml"
CARGO_LOCK="$DESKTOP_DIR/src-tauri/Cargo.lock"
FEED_DIR="$DESKTOP_DIR/.local-update-feed"
MACOS_BUNDLE_DIR="$DESKTOP_DIR/src-tauri/target/release/bundle/macos"

TMP_DIR="$(mktemp -d)"
cp "$TAURI_CONF" "$TMP_DIR/tauri.conf.json"
cp "$CARGO_TOML" "$TMP_DIR/Cargo.toml"
if [ -f "$CARGO_LOCK" ]; then
  cp "$CARGO_LOCK" "$TMP_DIR/Cargo.lock"
fi

RESTORED=0
cleanup() {
  if [ "$RESTORED" -eq 0 ]; then
    cp "$TMP_DIR/tauri.conf.json" "$TAURI_CONF"
    cp "$TMP_DIR/Cargo.toml" "$CARGO_TOML"
    if [ -f "$TMP_DIR/Cargo.lock" ]; then
      cp "$TMP_DIR/Cargo.lock" "$CARGO_LOCK"
    fi
    RESTORED=1
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

cd "$DESKTOP_DIR"

if [ -z "${TAURI_SIGNING_PRIVATE_KEY:-}" ]; then
  if [ ! -f "$HOME/.tauri/wanttotype.key" ]; then
    echo "Error: ~/.tauri/wanttotype.key not found and TAURI_SIGNING_PRIVATE_KEY is unset." >&2
    exit 1
  fi
  export TAURI_SIGNING_PRIVATE_KEY="$(cat "$HOME/.tauri/wanttotype.key")"
  export TAURI_SIGNING_PRIVATE_KEY_PASSWORD="${TAURI_SIGNING_PRIVATE_KEY_PASSWORD:-}"
fi

IDENTITY="$(security find-identity -v -p codesigning 2>/dev/null | awk -F'"' '/Developer ID Application/ { print $2; exit }')"
if [ -z "$IDENTITY" ]; then
  IDENTITY="$(security find-identity -v -p codesigning 2>/dev/null | awk -F'"' '/Apple Development/ { print $2; exit }')"
fi
if [ -n "$IDENTITY" ]; then
  export APPLE_SIGNING_IDENTITY="$IDENTITY"
fi

echo "==> Temporarily bumping version to $TARGET_VERSION to build signed updater package..."
node -e "
const fs = require('fs');
const target = process.argv[1];
const confPath = process.argv[2];
const cargoPath = process.argv[3];
const conf = JSON.parse(fs.readFileSync(confPath, 'utf8'));
conf.version = target;
fs.writeFileSync(confPath, JSON.stringify(conf, null, 2) + '\n');
let cargo = fs.readFileSync(cargoPath, 'utf8');
cargo = cargo.replace(/^version = \".*\"/m, 'version = \"' + target + '\"');
fs.writeFileSync(cargoPath, cargo);
" "$TARGET_VERSION" "$TAURI_CONF" "$CARGO_TOML"

rm -f "$MACOS_BUNDLE_DIR"/*.app.tar.gz "$MACOS_BUNDLE_DIR"/*.app.tar.gz.sig
npx tauri build --bundles app

TAR_GZ="$(ls -t "$MACOS_BUNDLE_DIR"/*.app.tar.gz 2>/dev/null | head -n1 || true)"
SIG_FILE="${TAR_GZ}.sig"

if [ -z "$TAR_GZ" ] || [ ! -f "$SIG_FILE" ]; then
  echo "Error: Failed to locate updater .app.tar.gz or .sig in $MACOS_BUNDLE_DIR" >&2
  exit 1
fi

mkdir -p "$FEED_DIR"
DEST_TAR_NAME="WantToType_${TARGET_VERSION}_aarch64.app.tar.gz"
cp "$TAR_GZ" "$FEED_DIR/$DEST_TAR_NAME"

node -e "
const fs = require('fs');
const target = process.argv[1];
const sigPath = process.argv[2];
const outPath = process.argv[3];
const tarName = process.argv[4];
const sig = fs.readFileSync(sigPath, 'utf8').trim();
const manifest = {
  version: target,
  notes: '本地测试更新包 v' + target + '：已支持内建远程自动更新与新UI细节优化',
  pub_date: new Date().toISOString(),
  platforms: {
    'darwin-aarch64': {
      signature: sig,
      url: 'http://127.0.0.1:17890/' + tarName,
    },
  },
};
fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + '\n');
" "$TARGET_VERSION" "$SIG_FILE" "$FEED_DIR/latest.json" "$DEST_TAR_NAME"

echo "==> Generated local update feed in $FEED_DIR (v$TARGET_VERSION)"

echo "==> Restoring original workspace version and rebuilding client..."
cleanup
bash "$SCRIPT_DIR/build-mac.sh"

echo "==> Ready! Run 'npm run update:serve' in desktop/ to test updating to v$TARGET_VERSION."
