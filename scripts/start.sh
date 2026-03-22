#!/bin/bash
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
DASHBOARD_DIR="$SCRIPT_DIR/../dashboard"
if [ ! -d "$DASHBOARD_DIR/node_modules" ]; then
  echo "Installing dashboard dependencies..."
  npm install --prefix "$DASHBOARD_DIR"
fi
npm run dev --prefix "$DASHBOARD_DIR"
