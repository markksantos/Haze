#!/bin/bash
set -euo pipefail

cd "$(dirname "$0")"

echo "=== Haze — Build, Test, Run ==="
echo ""

# Clean build
echo "[1/3] Building..."
swift build 2>&1
echo "    Build succeeded."
echo ""

# Run tests
echo "[2/3] Running tests..."
swift test 2>&1
echo "    Tests passed."
echo ""

# Open the app
echo "[3/3] Launching Haze..."
APP_PATH=$(swift build --show-bin-path)/Haze
echo "    Binary: $APP_PATH"
"$APP_PATH" &
echo "    Haze is running in the menu bar."
