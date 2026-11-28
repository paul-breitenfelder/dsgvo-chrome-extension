#!/usr/bin/env bash
# Erstellt das ZIP für den Chrome Web Store: nur Dateien, die die Erweiterung zur Laufzeit braucht.
# Aufruf aus dem Repository-Stamm: ./scripts/package.sh
set -euo pipefail
cd "$(dirname "$0")/.."

VERSION=$(python3 -c "import json; print(json.load(open('manifest.json'))['version'])")
OUT="build/dsgvo-scanner-${VERSION}.zip"
FILES=(
  manifest.json
  popup.html popup.css popup.js
  scanner.js analyze.js rules.js report.js config.js
  icons/icon16.png icons/icon32.png icons/icon48.png icons/icon128.png
  fonts/roboto-latin-wght-normal.woff2 fonts/roboto-latin-ext-wght-normal.woff2
  fonts/roboto-mono-latin-wght-normal.woff2 fonts/roboto-mono-latin-ext-wght-normal.woff2
  fonts/Roboto-OFL.txt fonts/RobotoMono-OFL.txt
  LICENSE
)

for f in "${FILES[@]}"; do [[ -f "$f" ]] || { echo "Fehlt: $f" >&2; exit 1; }; done
for f in *.js; do node --input-type=module --check < "$f" || { echo "Syntaxfehler: $f" >&2; exit 1; }; done

mkdir -p build
rm -f "$OUT"
# -X: keine Zusatz-Attribute, feste Reihenfolge; manifest.json liegt im ZIP-Stamm
zip -X -q "$OUT" "${FILES[@]}"
echo "$OUT ($(du -h "$OUT" | cut -f1))"
