#!/usr/bin/env bash
# CI emulator provisioning: writes the verifier keys on the throwaway AVD.
set -euo pipefail
adb -s emulator-5554 shell svc bluetooth disable || true
adb -s emulator-5554 shell settings put global bluetooth_on 0 || true
adb -s emulator-5554 shell settings put global verifier_verify_adb_installs 0 || true
adb -s emulator-5554 shell settings put global package_verifier_enable 0 || true
adb -s emulator-5554 shell settings put global window_animation_scale 0 || true
adb -s emulator-5554 shell input keyevent KEYCODE_WAKEUP || true
