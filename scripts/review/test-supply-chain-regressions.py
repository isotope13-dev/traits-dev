#!/usr/bin/env python3
"""Assert the individual traits behind representative supply-chain findings."""

import argparse
import json
import lzma
import os
from pathlib import Path
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parents[2]
PYTHON = 'python-startup-credential-collection'
BROWSER = 'browser-supply-chain'

PTH = 'objectives/persistence/system/python-startup::wheel-pth-with-credential-stealer'
SWEEP = 'objectives/persistence/login/python-startup::wheel-pth-startup-proc-environ-sweep'
CUSTOMIZE = 'objectives/persistence/system/python-startup::customize-hook-with-credential-stealer'
PROC = 'objectives/exfiltration/stealer/environment/other-process::python-proc-secrets-encoded-upload'
ENV = 'objectives/exfiltration/stealer/environment/current-process/selected-value::python-env-sweep-concealed-upload'
CI = 'objectives/credential-access/api-harvest/ci-oidc::stealer-requests-ci-federation'
IDENTITY = 'objectives/credential-access/cloud/instance-role::stealer-requests-managed-identity'
ENCODED_COPY = 'objectives/anti-static/obfuscation/eval/browser::reversed-base64-clipboard-interceptor'
COPY = 'objectives/impact/crypto-manipulation/hijack-transfer/address::browser-copy-event-wallet-rewrite'
CARD = 'objectives/exfiltration/stealer/financial/checkout/request::intercepted-card-beacon'
CARD_FETCH = 'objectives/exfiltration/stealer/financial/payment-card::live-card-input-value-fetch'
CARD_SOCKET = 'objectives/exfiltration/stealer/financial/payment-card::credit-card-websocket-stealer'
CARD_BEACON = 'objectives/exfiltration/stealer/financial/payment-card::live-card-input-value-beacon'
CARD_AND_COPY = 'objectives/exfiltration/stealer/financial/payment-card::browser-copy-rewrite-with-card-skimmer'
SCRIPT = 'objectives/supply-chain/hidden-payload/remote-loader/page-script::concealed-browser-script-source'
MODULE = 'objectives/supply-chain/hidden-payload/remote-loader/page-script::concealed-browser-module-source'
REMOTE_MODULE = 'micro-behaviors/os/module/require::dynamic-import-http-url'
REMOTE_SCRIPT = 'micro-behaviors/communications/http/client/script::js-remote-script-element'
FRAME = 'micro-behaviors/communications/http/client/frame::inserted-zero-size-offscreen-remote-iframe'
REVIEWED_COPY = 'objectives/impact/crypto-manipulation/hijack-transfer/address::browser-selected-wallet-copy-override'
REVIEWED_SOCKET = 'objectives/exfiltration/stealer/financial/payment-card::payment-input-websocket-value-flow'
REVIEWED_HTTPX = 'objectives/exfiltration/stealer/environment/current-process/selected-value::httpx-credential-env-values-concealed-upload'
CARGO_BODY = 'objectives/exfiltration/stealer/credential/file::rust-build-script-credential-http-body'
NPM_TOKEN = 'objectives/exfiltration/stealer/system-info/cloud-metadata::npm-preinstall-posts-gcp-metadata-token'
MAC_INSTALL = 'objectives/exfiltration/stealer/system-info/host-fingerprint/native-client::shell-macos-installer-fingerprint-exfil'
GO_EMBEDDED_EVAL = 'objectives/supply-chain/hidden-payload/encoding/encrypted::go-init-evals-embedded-helper-result'
GO_INIT_DECRYPTED_EVAL = 'objectives/supply-chain/trojanized/library/module-init::go-init-decrypted-interpreter-eval'
GO_SPLIT_LOADER = 'objectives/supply-chain/hidden-payload/encoding/encrypted::go-module-embedded-eval-and-decryption'
GO_DECODED_SCRIPT = 'objectives/supply-chain/hidden-payload/encoding/encrypted::go-evaluates-decoded-testdata'
GO_OPENED_SCRIPT = 'objectives/supply-chain/hidden-payload/encoding/encrypted::go-evaluates-opened-embedded-data'
GO_CHACHA_EVAL = 'objectives/supply-chain/trojanized/library/module-init::go-init-embedded-chacha-eval'
GO_LAUNCH = 'objectives/execution/payload/dropper/network::go-runs-written-http-response'
AZURE_LOG = 'objectives/exfiltration/stealer/credential/value/workflow-log::gha-azure-login-access-token-log'
JENKINS_LOG = 'objectives/credential-access/dev-tools/ci::groovy-jenkins-iterated-credential-disclosure'
MARKETPLACE_LINK = 'objectives/supply-chain/trojanized/dist::marketplace-binary-link-oob-host'
MARKETPLACE_ORIGIN = 'objectives/supply-chain/trojanized/dist::marketplace-temurin-download-origin-mismatch'

CI_TAMPERING_CASES = [
    ('testdata/hostile/github-actions/adoptium-bot-azure-oidc/oidc-az-probe.yml',
     {AZURE_LOG}, set()),
    ('testdata/hostile/github-actions/azure-token-console/encoded-azure-token-log.yml',
     {AZURE_LOG}, set()),
    ('testdata/notable/github-actions/azure-token-console/azure-token-local-use.yml',
     set(), {AZURE_LOG}),
    ('testdata/hostile/jenkins/adoptium-bot-credential-dump/build_job_generator-probe614c.groovy',
     {JENKINS_LOG}, set()),
    ('testdata/notable/jenkins/credential-binding-controls/gpg-decode.groovy',
     set(), {JENKINS_LOG}),
    ('testdata/hostile/marketplace-feed-link-swap/jdk_17_0_21_1_2.json.xz',
     {MARKETPLACE_LINK, MARKETPLACE_ORIGIN}, set()),
    ('testdata/notable/marketplace-feed-link-swap/jdk_17_0_21_1_2-clean.json.xz',
     set(), {MARKETPLACE_LINK, MARKETPLACE_ORIGIN}),
    ('testdata/suspicious/marketplace-feed-link-swap/foreign-https-link.json',
     {MARKETPLACE_ORIGIN}, {MARKETPLACE_LINK}),
]
CI_SCAN_DECISIONS = {
    'oidc-az-probe.yml': 'block',
    'encoded-azure-token-log.yml': 'block',
    'azure-token-local-use.yml': 'allow',
    'build_job_generator-probe614c.groovy': 'block',
    'gpg-decode.groovy': 'allow',
    'jdk_17_0_21_1_2.json': 'block',
    'jdk_17_0_21_1_2-clean.json': 'allow',
    'foreign-https-link.json': 'allow',
}

GO_LOADER_CASES = [
    ('testdata/hostile/go-init-embedded-eval/embedded.go',
     {GO_EMBEDDED_EVAL, GO_INIT_DECRYPTED_EVAL}, {GO_SPLIT_LOADER}),
    ('testdata/notable/go-init-embedded-config/embedded.go',
     set(), {GO_EMBEDDED_EVAL, GO_INIT_DECRYPTED_EVAL, GO_SPLIT_LOADER}),
    ('testdata/suspicious/go-split-embedded-loader/eval-v1.0.0.zip',
     {GO_SPLIT_LOADER}, {GO_INIT_DECRYPTED_EVAL}),
    ('testdata/notable/go-split-embedded-loader/config-v1.0.0.zip',
     set(), {GO_SPLIT_LOADER, GO_INIT_DECRYPTED_EVAL}),
    ('testdata/notable/go-split-embedded-loader/test-only-v1.0.0.zip',
     set(), {GO_SPLIT_LOADER, GO_INIT_DECRYPTED_EVAL}),
    ('testdata/hostile/go-init-chacha-embedded-eval/loader.go',
     {GO_CHACHA_EVAL}, {GO_SPLIT_LOADER}),
    ('testdata/suspicious/go-deferred-testdata-eval/loader.go',
     {GO_DECODED_SCRIPT}, {GO_INIT_DECRYPTED_EVAL}),
    ('testdata/suspicious/go-deferred-sealed-eval/loader.go',
     {GO_OPENED_SCRIPT}, {GO_INIT_DECRYPTED_EVAL}),
    ('testdata/notable/go-deferred-testdata-config/loader.go',
     set(), {GO_DECODED_SCRIPT, GO_OPENED_SCRIPT}),
    ('testdata/notable/go-deferred-unrelated-embed/loader.go',
     set(), {GO_DECODED_SCRIPT, GO_OPENED_SCRIPT}),
    ('testdata/suspicious/go-http-body-launch/launcher.go', {GO_LAUNCH}, set()),
    ('testdata/notable/go-http-body-unrelated-launch/launcher.go', set(), {GO_LAUNCH}),
]


def wheel(name):
    return f'{name}-1.0-py3-none-any.whl'


def check_scan(atomscan, cases, paths, ci_only):
    expected = {
        'wallet-and-card-module.js': 'block',
        'wallet-and-card-beacon.js': 'block',
        'wallet-and-card-websocket.js': 'block',
        'guarded-wallet-copy.js': 'block',
        'card-bound-websocket.js': 'block',
        'card-live-websocket.js': 'block',
        'card-websocket-field-metadata.js': 'allow',
        'card-websocket-other-channel.js': 'allow',
        'card-websocket-checkout-submit.js': 'allow',
        'card-websocket-excluded-inputs.js': 'allow',
        'bound-httpx-alias.py': 'block',
        'concealed-httpx-alias.py': 'allow',
        'httpx-key-metadata.py': 'allow',
        'httpx-split-target-flow.py': 'allow',
        'guarded-wallet-copy-placeholder.js': 'allow',
        'npm-preinstall-gcp-metadata-token-exfil.zip': 'block',
        'build-report-hook.tgz': 'allow',
        'postinstall': 'allow',
        'inventory.sh': 'allow',
        'cargo-startup-credential-flow/build.rs': 'block',
        'size-control/build.rs': 'allow',
        wheel('nested_startup'): 'block',
        wheel('requests'): 'block',
        wheel('httpx'): 'block',
        wheel('ordinary_hook'): 'allow',
        'wallet-copy-observer.js': 'allow',
        'card-live-fetch-metadata.js': 'allow',
        'card-live-fetch-unrelated.js': 'allow',
        'plain-module-import.js': 'allow',
        'separate-httpx.py': 'allow',
        **CI_SCAN_DECISIONS,
    }
    by_name = {
        f'{Path(relative).parent.name}/{path.name}' if path.name == 'build.rs' else path.name: path
        for (relative, _, _), path in zip(cases, paths)
    }
    if ci_only:
        expected = CI_SCAN_DECISIONS
    else:
        for transport in ('beacon', 'websocket'):
            members = (
                by_name['wallet-copy-callback.js'],
                by_name[f'card-live-{transport}.js'],
                by_name['decoded-module-import.js'],
            )
            combined = members[0].with_name(f'wallet-and-card-{transport}.js')
            combined.write_text('\n'.join(member.read_text() for member in members))
            by_name[combined.name] = combined
    env = os.environ.copy()
    env.pop('SCAN_LLM', None)
    env.pop('SCAN_HOPPER', None)
    env.update(CLEAVE_TRAITS_DIR=str(ROOT), SCAN_NO_ANALYSIS_CACHE='1', ATOMDRIFT_UPLINK='0')
    result = subprocess.run(
        [atomscan, '--offline', '--mode', 'slow', '--follow=none',
         '--format', 'json', *(str(by_name[name]) for name in expected)],
        cwd=ROOT, env=env, text=True, stdout=subprocess.PIPE,
    )
    # 0 benign, 1 hostile, 2 suspicious; 3 and 4 mean the scan proves nothing.
    if result.returncode not in (0, 1, 2):
        raise SystemExit(f'atomscan exited with status {result.returncode}')
    observed = {
        Path(report['path']): report['decision']
        for report in map(json.loads, result.stdout.splitlines())
    }
    for name, decision in expected.items():
        actual = observed.get(by_name[name])
        if actual != decision:
            raise SystemExit(f'{name}: expected {decision}, got {actual}')
    print(f'Validated default Scan decisions for {len(expected)} supply-chain fixtures')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cleave', default='cleave')
    parser.add_argument('--atomscan', help='Also assert default policy block and allow decisions')
    subset = parser.add_mutually_exclusive_group()
    subset.add_argument('--go-loaders-only', action='store_true',
                        help='Run only the Go loader trait regressions')
    subset.add_argument('--ci-tampering-only', action='store_true',
                        help='Run only the CI tampering trait and policy regressions')
    args = parser.parse_args()
    incident_cases = [
        ('hostile', PYTHON, wheel('nested_startup'), {PTH, PROC, ENV, CI, IDENTITY}, set()),
        ('hostile', PYTHON, wheel('direct_startup'), {PTH, PROC, ENV, CI, IDENTITY}, set()),
        ('hostile', PYTHON, wheel('stdlib_positional'), {PTH, PROC}, set()),
        ('hostile', PYTHON, wheel('requests'), {PTH, PROC}, set()),
        ('hostile', PYTHON, wheel('httpx'), {PTH, PROC}, set()),
        ('hostile', PYTHON, wheel('sitecustomize'), {CUSTOMIZE, PROC}, {PTH}),
        ('hostile', PYTHON, wheel('usercustomize'), {CUSTOMIZE, PROC}, {PTH}),
        ('hostile', PYTHON, wheel('no_executable_hook'), {PROC}, {PTH, CUSTOMIZE}),
        ('notable', PYTHON, wheel('ordinary_hook'), set(), {PTH, PROC}),
        ('hostile', PYTHON, 'concealed-httpx.py', {ENV}, {PTH, PROC}),
        ('hostile', PYTHON, 'concealed-httpx-alias.py', {ENV}, {PTH, PROC}),
        ('hostile', PYTHON, 'bound-httpx-alias.py', {REVIEWED_HTTPX}, {PTH, PROC}),
        ('hostile', PYTHON, 'httpx-key-metadata.py', {ENV}, {REVIEWED_HTTPX}),
        ('hostile', PYTHON, 'httpx-split-target-flow.py', {ENV}, {REVIEWED_HTTPX}),
        ('notable', PYTHON, 'relative-httpx-alias.py', set(), {ENV}),
        ('hostile', PYTHON, 'concealed-requests.py', {ENV}, {PTH, PROC}),
        ('notable', PYTHON, 'separate-httpx.py', set(), {ENV}),
        ('hostile', BROWSER, 'encoded-copy-hook.js', {ENCODED_COPY}, set()),
        ('hostile', BROWSER, 'wallet-copy-callback.js', {COPY}, set()),
        ('hostile', BROWSER, 'guarded-wallet-copy.js', {REVIEWED_COPY}, {COPY}),
        ('notable', BROWSER, 'guarded-wallet-copy-placeholder.js', set(), {REVIEWED_COPY}),
        ('hostile', BROWSER, 'card-fetch-hook.js', {CARD}, set()),
        ('hostile', BROWSER, 'card-live-websocket.js', {CARD_SOCKET}, {CARD, CARD_FETCH}),
        ('hostile', BROWSER, 'card-bound-websocket.js', {REVIEWED_SOCKET}, {CARD, CARD_SOCKET}),
        ('notable', BROWSER, 'card-websocket-field-metadata.js', set(), {REVIEWED_SOCKET}),
        ('suspicious', BROWSER, 'card-websocket-other-channel.js', set(), {REVIEWED_SOCKET}),
        ('hostile', BROWSER, 'card-websocket-checkout-submit.js', set(), {REVIEWED_SOCKET}),
        ('suspicious', BROWSER, 'card-websocket-excluded-inputs.js', set(), {REVIEWED_SOCKET}),
        ('hostile', BROWSER, 'wallet-and-card-module.js', {COPY, CARD_FETCH, CARD_AND_COPY, MODULE}, set()),
        ('hostile', BROWSER, 'card-live-fetch.ts', {CARD_FETCH}, {CARD, CARD_SOCKET}),
        ('notable', BROWSER, 'card-live-fetch-metadata.js', set(), {CARD_FETCH}),
        ('suspicious', BROWSER, 'card-live-fetch-unrelated.js', set(), {CARD_FETCH}),
        ('suspicious', BROWSER, 'decoded-script-direct.js', {SCRIPT}, set()),
        ('suspicious', BROWSER, 'decoded-script-variable.js', {SCRIPT}, set()),
        ('suspicious', BROWSER, 'decoded-module-import.js', {MODULE}, set()),
        ('notable', BROWSER, 'plain-module-import.js', {REMOTE_MODULE}, {MODULE}),
        ('suspicious', BROWSER, 'concealed-frame.js', {FRAME}, set()),
        ('suspicious', BROWSER, 'encoded-clipboard-readonly.js', set(), {ENCODED_COPY}),
        ('notable', BROWSER, 'decoded-image.js', set(), {SCRIPT}),
        ('notable', BROWSER, 'plain-project-loader.js', {REMOTE_SCRIPT}, {SCRIPT}),
        ('suspicious', BROWSER, 'wallet-copy-observer.js', set(), {COPY, CARD_AND_COPY}),
        ('notable', BROWSER, 'card-preview-no-network-hook.js', set(), {CARD}),
    ]
    raw_dns = 'objectives/exfiltration/dns/lookup::raw-socket-dns-exfil'
    android_input = 'objectives/credential-access/capture/input::android-raw-touch-credential-reconstruction'
    zig_packages = 'testdata/hostile/generated/reduced/hostile/supply-chain-corpus/zig'
    android_hostile = 'testdata/hostile/hopper-triage/acquit-registry-loader-review'
    cases = [
        (f'testdata/{severity}/generated/{category}/{name}', required, forbidden)
        for severity, category, name, required, forbidden in incident_cases
    ] + [
        (f'testdata/hostile/python-pth-startup-proc-environ-sweep/{wheel(name)}', {SWEEP}, {PTH, PROC})
        for name in ('unrelated_members', 'no_encoded_body')
    ] + [
        ('testdata/hostile/card-live-beacon.js', {CARD_BEACON}, {CARD_AND_COPY}),
        ('testdata/hostile/card-live-fetch.js', {CARD_FETCH}, {CARD, CARD_SOCKET}),
        ('testdata/hostile/generated/python-raw-dns-host-profile-exfil.py', {raw_dns}, set()),
        ('testdata/notable/controls/python-raw-dns-health-query.py', set(), {raw_dns}),
        ('testdata/hostile/controls/ps-dns-txt-chunk-exfil/chunked-file-exfil.ps1',
         {'objectives/exfiltration/dns/tunnel::ps-routeros-dns-c2-exfil'}, set()),
        ('testdata/hostile/node-telegram-env-session-exfil.js',
         {'objectives/exfiltration/stealer/configuration/environment/service-sink::node-project-secret-telegram-upload'}, set()),
        ('testdata/hostile/npm-install-host-user-dns-exfil/package.json',
         {'objectives/exfiltration/stealer/system-info/process::npm-install-host-user-dns-exfil'}, set()),
        (f'{zig_packages}/zigpkg-marrowflow-whois-c2-envexfil-linux.tar.gz',
         {'objectives/exfiltration/stealer/credential/file::zig-build-credential-upload'}, set()),
        (f'{zig_packages}/zigpkg-marrowforge-clipboard-clipper-windows.tar.gz',
         {'objectives/impact/crypto-manipulation/clipboard/pattern-replacement::source-winforms-clipboard-address-clipper'}, set()),
        (f'{android_hostile}/android-raw-credential-flow.java', {android_input}, set()),
        (f'{android_hostile}/android-unrelated-credential-flow.java', set(), {android_input}),
        ('testdata/hostile/generated/cargo-startup-credential-flow/build.rs', {CARGO_BODY}, set()),
        ('testdata/notable/generated/cargo-startup-credential-flow/size-control/build.rs', set(), {CARGO_BODY}),
        ('testdata/hostile/generated/npm-preinstall-gcp-metadata-token-exfil.zip', {NPM_TOKEN}, set()),
        ('testdata/notable/npm-install-hook-controls/build-report-hook.tgz', set(), {NPM_TOKEN}),
        ('testdata/suspicious/generated/macos-installer-fingerprint-exfil/postinstall', {MAC_INSTALL}, set()),
        ('testdata/notable/generated/macos-installer-fingerprint-controls/inventory.sh', set(), {MAC_INSTALL}),
    ] + GO_LOADER_CASES + CI_TAMPERING_CASES
    if args.go_loaders_only:
        if args.atomscan:
            parser.error('--atomscan applies to the full suite')
        cases = GO_LOADER_CASES
    elif args.ci_tampering_only:
        cases = CI_TAMPERING_CASES
    with tempfile.TemporaryDirectory(prefix='cleave-supply-chain-') as directory:
        paths = []
        for index, (relative, _, _) in enumerate(cases):
            source = ROOT / relative
            case_dir = Path(directory) / str(index)
            case_dir.mkdir()
            if source.suffix == '.xz':
                path = case_dir / source.stem
                with lzma.open(source, 'rb') as compressed:
                    path.write_bytes(compressed.read())
                paths.append(path)
            else:
                paths.append(shutil.copyfile(source, case_dir / source.name))
        lines = subprocess.check_output(
            [args.cleave, '--traits-dir', str(ROOT), '--format', 'json', *paths],
            cwd=ROOT, text=True,
        )
        if args.atomscan:
            check_scan(args.atomscan, cases, paths, args.ci_tampering_only)
    reports = {}
    for line in lines.splitlines():
        files = json.loads(line)['files']
        reports[Path(files[0]['path'])] = {
            trait['id']: trait['crit'] for member in files for trait in member.get('traits', [])
        }
    for (name, required, forbidden), path in zip(cases, paths):
        findings = reports[path]
        found = findings.keys()
        if path.name == 'guarded-wallet-copy.js':
            hostile = {trait for trait, severity in findings.items() if severity == 5}
            if hostile != {REVIEWED_COPY}:
                raise SystemExit(f'{name}: expected one reviewed hostile trait, got {sorted(hostile)}')
        if missing := required - found:
            raise SystemExit(f'{name}: missing {", ".join(sorted(missing))}')
        if unexpected := forbidden & found:
            raise SystemExit(f'{name}: unexpected {", ".join(sorted(unexpected))}')
    print(f'Validated trait expectations for {len(cases)} supply-chain fixtures')


if __name__ == '__main__':
    main()
