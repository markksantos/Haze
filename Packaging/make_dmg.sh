#!/bin/bash
#
# Package dist/Haze.app into a distributable dist/Haze.dmg with an
# Applications drag-install layout. Run build_app.sh first.
#
# For a notarized release, sign the .app (SIGN_IDENTITY) before building the
# DMG, then notarize + staple the DMG (see README.md).
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST="$ROOT/dist"
APP="$DIST/Haze.app"
DMG="$DIST/Haze.dmg"
STAGING="$DIST/dmg-staging"

[ -d "$APP" ] || { echo "error: $APP not found. Run Packaging/build_app.sh first."; exit 1; }

echo "==> Staging DMG contents…"
rm -rf "$STAGING" "$DMG"
mkdir -p "$STAGING"
cp -R "$APP" "$STAGING/"
ln -s /Applications "$STAGING/Applications"

echo "==> Building DMG…"
hdiutil create \
  -volname "Haze" \
  -srcfolder "$STAGING" \
  -ov -format UDZO \
  "$DMG"

rm -rf "$STAGING"
echo ""
echo "Done: $DMG"
