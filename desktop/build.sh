#!/bin/sh
# 도레미파 윈도우 포터블 프로그램 만들기 (리눅스에서 실행)
set -e
cd "$(dirname "$0")"
npm i -D electron@33 electron-builder@25 xlsx@0.18.5 resedit@2 --no-audit --no-fund
cp node_modules/xlsx/dist/xlsx.full.min.js app/
sed -e 's#https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js#xlsx.full.min.js#' -e 's#<script defer src="/_vercel/insights/script.js"></script>##' ../index.html > app/index.html
npx electron-builder --win portable --x64 --dir
node seticon.mjs "dist/win-unpacked/도레미파.exe"
npx electron-builder --win portable --x64 --prepackaged dist/win-unpacked
