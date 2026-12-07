#!/bin/bash
# Copia il gioco dentro l'app (copia offline) e crea AAB + APK firmati.
set -e
cd "$(dirname "$0")"
python3 ../tools/manifest.py   # files.json deve corrispondere ai file inclusi nell'app
rm -rf app/src/main/assets/game && mkdir -p app/src/main/assets/game
cp -r ../index.html ../style.css ../game.js ../manifest.webmanifest ../balance.json ../files.json ../assets app/src/main/assets/game/
export ANDROID_HOME=${ANDROID_HOME:-/opt/android-sdk}
echo "sdk.dir=$ANDROID_HOME" > local.properties
./gradlew --no-daemon -q --max-workers=1 bundleRelease assembleRelease
mkdir -p ../download
cp app/build/outputs/bundle/release/app-release.aab ../download/CostaPescatore.aab
cp app/build/outputs/apk/release/app-release.apk ../download/CostaPescatore.apk
ls -la ../download
