#!/bin/sh
# Copies only what the app needs into ./site. Nothing else in the repo is ever published.
set -eu
cd "$(dirname "$0")"
rm -rf site
mkdir site
cp index.html sw.js manifest.json icon-192.png icon-512.png LICENSE-phosphor.txt 404.html _headers site/
