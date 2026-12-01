#!/usr/bin/env bash
# Crea calculadora.zip con solo los archivos de la extensión (lo que se sube a la Chrome Web Store).
set -e
cd "$(dirname "$0")"
VERSION=$(python3 -c "import json;print(json.load(open('manifest.json'))['version'])")
rm -f "calculadora-$VERSION.zip"
zip -q "calculadora-$VERSION.zip" manifest.json background.js icon-draw.js \
  popup.html popup.css popup.js iconos.html iconos.js icons/icon16.png icons/icon32.png icons/icon48.png icons/icon128.png
echo "Creado calculadora-$VERSION.zip"
