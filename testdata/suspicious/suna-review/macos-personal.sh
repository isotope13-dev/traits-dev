shot() { killall UserNotificationCenter 2>/dev/null || true; sleep 1; screencapture -x "$EV/$1.png"; }
sudo installer -pkg "$RUNNER_TEMP/pkg/KortixCapture-$TAG-arm64.pkg" -target / 2>&1 | tee "$EV/installer.txt"
exe="/Applications/Kortix Capture.app/Contents/MacOS/Kortix Capture"
echo "EXE=$exe" >> "$GITHUB_ENV"
lib="$HOME/Library/Application Support/ai.kortix.capture"
echo "LIB=$lib" >> "$GITHUB_ENV"
# The installer opens the window once, on onboarding. The recorder already runs in the background.
t0=$SECONDS
until [ -f "$lib/ui.lock" ] || [ $((SECONDS - t0)) -ge 90 ]; do sleep 1; done
echo "ui.lock after $((SECONDS - t0)) s: $([ -f "$lib/ui.lock" ] && echo yes || echo no)" | tee "$EV/window.txt"
sleep 4
killall UserNotificationCenter 2>/dev/null || true; sleep 2
# The front-most normal window (CGWindowList is ordered front to back) belongs to Kortix Capture.
osascript -l JavaScript > "$EV/frontmost.txt" 2>&1 <<'JXA' || true
ObjC.import('CoreGraphics');
var l = ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo($.kCGWindowListOptionOnScreenOnly | $.kCGWindowListExcludeDesktopElements, 0)));
var w = l.filter(function (x) { return x.kCGWindowLayer == 0 && ['Window Server', 'universalAccessAuthWarn', 'UserNotificationCenter', 'SecurityAgent', 'Dock'].indexOf(x.kCGWindowOwnerName) < 0; });
w[0].kCGWindowOwnerName;
JXA
t0=$SECONDS; state=""
until [ -n "$state" ] && [ "$state" != "not_recording" ] || [ $((SECONDS - t0)) -ge 90 ]; do
  sleep 3; state="$("$exe" --json status 2>/dev/null | python3 -c 'import json,sys;print(json.load(sys.stdin).get("state",""))' 2>/dev/null || true)"
done
echo "state before the permission: $state" | tee "$EV/state-before-permission.txt"
"$exe" --json onboard --status > "$EV/onboarding-status-install.json" 2>&1 || true
sleep 6
shot onboarding-permission
# Allow Screen Recording (the runner image may refuse the TCC write: the shot above then stays the last step).
for db in "/Library/Application Support/com.apple.TCC/TCC.db" "$HOME/Library/Application Support/com.apple.TCC/TCC.db"; do
  for svc in kTCCServiceScreenCapture kTCCServiceAccessibility kTCCServiceListenEvent; do
    sudo sqlite3 "$db" "INSERT OR REPLACE INTO access (service, client, client_type, auth_value, auth_reason, auth_version, flags, last_modified) VALUES ('$svc','ai.kortix.capture',0,2,4,1,0,strftime('%s','now'));" >> "$EV/tcc.txt" 2>&1 && echo "tcc write ok: $svc $db" >> "$EV/tcc.txt" || echo "tcc write refused: $svc $db" >> "$EV/tcc.txt"
  done
done
cat "$EV/tcc.txt"
t0=$SECONDS; state=""
until [ "$state" = "recording" ] || [ $((SECONDS - t0)) -ge 150 ]; do
  sleep 3; state="$("$exe" --json status 2>/dev/null | python3 -c 'import json,sys;print(json.load(sys.stdin).get("state",""))' 2>/dev/null || true)"
done
echo "state after install: $state (after $((SECONDS - t0)) s)" | tee "$EV/state-after-install.txt"
sleep 8
# The window the installer opened is the one in front (an accessory app still takes focus).
shot onboarding-connect
{ echo "tray lock: $([ -f "$lib/tray.lock" ] && echo yes || echo no)"; echo "notify lines:"; grep -rh "\[notify\]" "$lib/logs" 2>/dev/null | head -5 || true; echo "recorder: $(pgrep -f 'kortix-capture record|Kortix Capture record' | wc -l | tr -d ' ')"; } 2>&1 | tee "$EV/silent-install.txt"
{ echo "legacy plists left: $(ls "$HOME/Library/LaunchAgents" | grep -Ec 'ai\.kortix\.capture\.(tray|service)' || true)"; echo "legacy processes left: $(pgrep -f "$HOME/Applications/Kortix Capture.app" | wc -l | tr -d ' ')"; echo "library kept: $(cat "$HOME/Library/Application Support/ai.kortix.capture/keep.txt" 2>/dev/null || echo MISSING)"; } | tee "$EV/legacy-after.txt"
lsappinfo list > "$EV/lsappinfo-installed.txt" 2>&1 || true
"$exe" --json sync status > "$EV/sync-off.json" 2>&1 || true
"$exe" --json status > "$EV/status-installed.json" 2>&1 || true
