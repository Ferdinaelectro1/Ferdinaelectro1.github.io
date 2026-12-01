#!/usr/bin/env bash
# =====================================================================
# Start the website locally for previewing (including project pages).
# Usage:
#   - Double-click this file (choose "Run")
#   - Or run: ./demarrer-le-site.sh
# =====================================================================

cd "$(dirname "$0")" || exit 1

PORT=8000
URL="http://localhost:$PORT"

echo "======================================================"
echo "  Starting the website..."
echo "  Open it at: $URL"
echo "  (To stop the server, press Ctrl + C)"
echo "======================================================"

( sleep 1
  if command -v xdg-open >/dev/null 2>&1; then xdg-open "$URL"
  elif command -v open     >/dev/null 2>&1; then open "$URL"
  fi ) &

if command -v python3 >/dev/null 2>&1; then
    python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
    python -m http.server "$PORT"
else
    echo "Python is not installed. Install it or use the"
    echo "'Live Server' extension in VS Code to run the website."
    read -r -p "Press Enter to close..."
fi
