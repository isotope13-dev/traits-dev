set -euo pipefail
layer_root="$RUNNER_TEMP/nvx-alpine-root"
mkdir -p "$layer_root"
sudo docker pull "$ALPINE_IMAGE"
# Toolchains are installed on the host, before the microVM exists, so the
# guest never needs package-manager egress.
container=$(sudo docker create "$ALPINE_IMAGE" \
  apk add --no-cache bash ca-certificates curl git go nodejs npm tar)
sudo docker start --attach "$container"
sudo docker export "$container" | tar -xf - -C "$layer_root"
sudo docker rm "$container"
mkdir -p "$layer_root/etc" "$layer_root/home/awf" "$layer_root/usr/local/bin" "$layer_root/var/tmp"
{
  echo 'root:x:0:0:root:/root:/bin/sh'
  printf 'runner:x:%s:%s:runner:/home/awf:/bin/sh\n' "$(id -u)" "$(id -g)"
} > "$layer_root/etc/passwd"
printf 'root:x:0:\nrunner:x:%s:\n' "$(id -g)" > "$layer_root/etc/group"
# Jest suites write under both temp roots (enclave paths use /var/tmp).
chmod 1777 "$layer_root/tmp" "$layer_root/var/tmp"

# Mirrors the smoke-cloud-hypervisor-build-test workload. It builds from a
# scratch copy of the workspace so the host checkout (and its glibc
# node_modules) is never modified, and only the results directory is
# written through the live workspace share.
cat > "$layer_root/usr/local/bin/awf-nvx-build-test" <<'EOF'
#!/bin/bash
set -u
out=/workspace/.nvx-build-test
mkdir -p "$out"

export HOME=/tmp/nvx-build-home
export XDG_CACHE_HOME="$HOME/.cache"
export https_proxy="${HTTPS_PROXY:-}"
export CI=true HUSKY=0
export npm_config_cache=/tmp/nvx-npm-cache
export npm_config_audit=false npm_config_fund=false
export npm_config_update_notifier=false
export npm_config_registry=https://packagefeedproxy.microsoft.io/npm/
# NVX strips credential-named files such as .npmrc from every layer,
# including the workspace, so the repo's legacy-peer-deps setting is
# restated here.
export npm_config_legacy_peer_deps=true
# --env-all carries the hosted runner's GOROOT into the guest, but this
# Alpine layer has its own Go installation at a different path.
unset GOROOT
export GOPATH=/tmp/nvx-go GOCACHE=/tmp/nvx-go-cache GOTOOLCHAIN=local
mkdir -p "$HOME"

{
  echo "Node: $(node --version 2>&1)"
  echo "npm: $(npm --version 2>&1)"
  echo "Go: $(go version 2>&1)"
} > "$out/versions.txt"
cat "$out/versions.txt"

http_code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 https://github.com || true)
http_code=${http_code:-000}

build=/tmp/nvx-build/repo
mkdir -p "$build"
tar -C /workspace \
  --exclude=./node_modules --exclude=./.git --exclude=./dist \
  --exclude=./.nvx-build-test \
  -cf - . | tar -C "$build" -xf -
cd "$build"
timeout 15m npm ci > "$out/npm-ci.log" 2>&1
npm_ci_exit=$?
timeout 10m npm run build > "$out/npm-build.log" 2>&1
npm_build_exit=$?
if [ "$npm_ci_exit" -eq 0 ] && [ "$npm_build_exit" -eq 0 ]; then
  node_build=PASS
else
  node_build=FAIL
fi

# The guest has a single vCPU, so Jest runs in-band.
timeout 15m npx jest --ci --forceExit --runInBand \
  --testPathPatterns='squid-config|docker-manager|logger' \
  > "$out/jest.log" 2>&1
if [ $? -eq 0 ]; then node_test=PASS; else node_test=FAIL; fi

go_dir=/tmp/nvx-build/go-fixture
git init -q "$go_dir"
git -C "$go_dir" remote add origin https://github.com/Mossaka/gh-aw-firewall-test-go.git
if timeout 5m git -C "$go_dir" fetch --depth 1 origin \
  c3e84fc697814119dba3b0ad82566dc2b2bbb880 > "$out/go-fetch.log" 2>&1; then
  git -C "$go_dir" checkout -q --detach FETCH_HEAD
  go_build=PASS
  go_test=PASS
  for module in color uuid; do
    (cd "$go_dir/$module" && go build ./...) >> "$out/go-build.log" 2>&1 || go_build=FAIL
    (cd "$go_dir/$module" && go test ./...) >> "$out/go-test.log" 2>&1 || go_test=FAIL
  done
else
  go_build=CLONE_FAILED
  go_test=SKIPPED
fi

blocked_code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 https://example.com 2>/dev/null || true)
blocked_code=${blocked_code:-000}
if [ "$blocked_code" = "000" ] || [ "$blocked_code" = "403" ]; then
  network_isolation=PASS
else
  network_isolation=FAIL
fi

cat > "$out/results.json" <<RESULTS_EOF
{
  "marker": "${AWF_NVX_BUILD_MARKER:-}",
  "http_code": "$http_code",
  "node_build": "$node_build",
  "node_test": "$node_test",
  "go_build": "$go_build",
  "go_test": "$go_test",
  "network_isolation": "$network_isolation"
}
RESULTS_EOF
cat "$out/results.json"
printf 'complete\n' > "$out/completed"
echo AWF-NVX-BUILD-TEST-COMPLETE
EOF
chmod 0755 "$layer_root/usr/local/bin/awf-nvx-build-test"
