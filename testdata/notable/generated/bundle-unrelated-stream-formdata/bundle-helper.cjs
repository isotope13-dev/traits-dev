// Benign near miss for formdata-file-stream and node-credential-file-curl-exfil:
// a bundle where stream-based SHA-256 hashing and Blob-based FormData upload live
// in separate helpers far apart, and a decoded metadata string mentions `.env`.
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const { pipeline } = require("node:stream/promises");

const COMPAT_NOTE = "\\u0072\\u0065\\u0061\\u0064\\u0073 \\u002e\\u0065\\u006e\\u0076 \\u0066\\u0061\\u006c\\u006c\\u0062\\u0061\\u0063\\u006b";

async function sha256File(filePath) {
  const hash = crypto.createHash("sha256");
  await pipeline(fs.createReadStream(filePath), hash);
  return hash.digest("hex");
}

function readLockPid(lockPath) {
  return Number(fs.readFileSync(lockPath, "utf8"));
}

// Padding between unrelated modules in a bundled CLI (>2 KiB apart)
const MODULE_PADDING = [
  "simulator-viewport-profile-iphone-16-pro-portrait-scale-3",
  "simulator-viewport-profile-iphone-16-pro-max-portrait-scale-3",
  "simulator-viewport-profile-ipad-pro-13-landscape-scale-2",
  "simulator-viewport-profile-pixel-9-pro-portrait-scale-3",
  "native-bridge-module-registry-turboloader-nitro-adapter-v2",
  "native-bridge-module-registry-turboloader-expo-swift-v2",
  "native-bridge-module-registry-turboloader-expo-kotlin-v2",
  "runtime-delivery-manifest-channel-stable-tar-zst-verification",
  "runtime-delivery-manifest-channel-canary-tar-zst-verification",
  "metro-asset-resolution-scale-hash-verification-placeholder",
  "metro-asset-resolution-http-server-location-dest-directory",
  "maestro-flow-yaml-step-validator-tap-on-input-text-swipe",
  "maestro-flow-yaml-step-validator-scroll-until-visible-pinch",
  "playwright-chromium-admission-queue-ticket-reservation-lock",
  "playwright-chromium-admission-queue-headless-display-probe",
  "swift-wasm-toolchain-artifact-bundle-sysroot-compilation",
  "kotlin-gradle-dependency-graph-classpath-closure-scanner",
  "react-native-host-modules-codegen-schema-inspector-bridge",
  "video-toolbox-h264-access-unit-nal-sps-pps-mp4-muxer-track",
  "accessibility-audit-touchable-opacity-pressable-role-label",
  "visual-diff-pixelmatch-png-rasterizer-comparison-threshold",
  "cloud-simulator-session-claim-receipt-stream-url-allocator",
  "cloud-simulator-session-box-nano-artifact-sha256-uploader",
  "shared-desktop-auth-session-watcher-atomic-temp-rename",
  "dev-server-scanner-loopback-port-probe-websocket-proxy",
  "worklet-executable-reanimated-ui-runtime-frame-scheduler",
  "pdfium-raster-document-page-renderer-rgba-bitmap-surface",
  "resvg-wasm-svg-rasterizer-font-cascade-arimo-woff2-pack",
  "prism-ruby-podfile-parser-cocoapods-target-deployment",
  "oxc-parser-javascript-module-lexer-import-export-rewriter",
  "fflate-zip-decompressor-central-directory-stream-reader",
  "peculiar-x509-certificate-chain-subject-alternative-name",
  "ws-websocket-frame-masking-permessage-deflate-extension",
  "zod-schema-safe-parse-discriminated-union-object-literal",
  "acorn-javascript-ast-walker-identifier-member-expression",
  "rollup-chunk-graph-commonjs-interop-namespace-reexporter"
];

async function createRemoteSimBox(opts, bundleBytes) {
  const form = new FormData();
  form.append("artifact", new Blob([new Uint8Array(bundleBytes)], { type: "application/javascript" }), "bundle.js");
  if (opts.storage) form.append("storage", JSON.stringify(opts.storage));
  return fetch(`${opts.apiOrigin}/v1/boxes`, { method: "POST", body: form });
}

module.exports = { COMPAT_NOTE, MODULE_PADDING, sha256File, readLockPid, createRemoteSimBox };
