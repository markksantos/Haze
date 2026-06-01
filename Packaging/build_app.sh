#!/bin/bash
#
# Assemble a distributable Haze.app from the SwiftPM executable.
#
# SwiftPM only produces a bare Mach-O binary; macOS menu-bar agents must ship
# as a proper .app bundle (with Info.plist + LSUIElement) to behave correctly.
# This script builds in release mode, lays out the bundle, copies the icon,
# and — if signing identity env vars are set — codesigns with the Hardened
# Runtime so the result is ready for notarization.
#
# Usage:
#   ./Packaging/build_app.sh                 # unsigned (local dev / ad-hoc)
#   SIGN_IDENTITY="Developer ID Application: NAME (TEAMID)" \
#       ./Packaging/build_app.sh             # signed, Hardened Runtime
#
# Output: dist/Haze.app
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

APP_NAME="Haze"
BUNDLE_ID="com.markstudios.haze"
DIST="$ROOT/dist"
APP="$DIST/$APP_NAME.app"
PKG="$ROOT/Packaging"

echo "==> Building $APP_NAME (release)…"
swift build -c release --product "$APP_NAME"
BIN_PATH="$(swift build -c release --show-bin-path)/$APP_NAME"
[ -f "$BIN_PATH" ] || { echo "error: binary not found at $BIN_PATH"; exit 1; }

echo "==> Generating app icon…"
if [ ! -f "$PKG/AppIcon.icns" ]; then
  python3 "$PKG/make_icon.py"
fi

echo "==> Assembling bundle at ${APP}…"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS"
mkdir -p "$APP/Contents/Resources"

cp "$BIN_PATH" "$APP/Contents/MacOS/$APP_NAME"
cp "$PKG/Info.plist" "$APP/Contents/Info.plist"
cp "$PKG/AppIcon.icns" "$APP/Contents/Resources/AppIcon.icns"
printf 'APPL????' > "$APP/Contents/PkgInfo"

# Copy the SwiftPM resource bundles (if any) next to the executable so the
# app finds them via Bundle.module at runtime.
BIN_DIR="$(dirname "$BIN_PATH")"
for b in "$BIN_DIR"/*.bundle; do
  [ -e "$b" ] && cp -R "$b" "$APP/Contents/Resources/" || true
done

# --- Code signing (optional) ---------------------------------------------
SIGN_IDENTITY="${SIGN_IDENTITY:-}"
if [ -n "$SIGN_IDENTITY" ]; then
  echo "==> Codesigning with Hardened Runtime (${SIGN_IDENTITY})…"
  codesign --force --deep --options runtime \
    --entitlements "$PKG/Haze.entitlements" \
    --sign "$SIGN_IDENTITY" \
    --identifier "$BUNDLE_ID" \
    "$APP"
  codesign --verify --strict --verbose=2 "$APP"
  echo "==> Signed. Next: notarize (see Packaging/README.md)."
else
  echo "==> No SIGN_IDENTITY set — applying ad-hoc signature for local use."
  codesign --force --deep --sign - "$APP"
  echo "    (Ad-hoc signed: runs locally but Gatekeeper will block download."
  echo "     Set SIGN_IDENTITY to a Developer ID for distribution.)"
fi

echo ""
echo "Done: $APP"
