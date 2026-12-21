#!/usr/bin/env python3
"""Scan Go supply-chain fixtures as data and assert their distinguishing findings."""

import argparse
import json
import os
from pathlib import Path
import subprocess


ROOT = Path(__file__).resolve().parents[2]
AUDIT = [
    ('Impersonated import',
     'hostile/graphalgo-go-module-consumer/orderedbtree-alias-consumer.zip',
     'well-known/malware/trojan/graphalgo::graphalgo-go-trojan-module-consumer', 5,
     ['notable/graphalgo-go-module-consumer/google-btree-consumer.zip',
      'suspicious/graphalgo-go-module-consumer/btreex-declared-not-imported.zip']),
    ('Generator hook',
     'hostile/generated/hashicorp-ci-copycats/go-generate-env-curl.go',
     'objectives/supply-chain/trojanized/build-pipeline::go-generate-shell-env-exfil', 5,
     ['notable/go-generator-version/pinned.go']),
    ('Native build hook',
     'hostile/cgo-gcc-plugin-constructor/cve-2018-6574-2-cgo-plugin.zip',
     'objectives/execution/trigger/build-hook::cgo-gcc-plugin-constructor-payload-hook', 5,
     ['hostile/generated/go-cgo-wrapper-archive/original.zip']),
    ('Test setup upload',
     'hostile/generated/hashicorp-ci-copycats/go-testmain-env-trycloudflare.go',
     'objectives/exfiltration/http/environment::go-environ-post-oob-or-tunnel', 5,
     ['notable/go-audit-test-status/runner_test.go']),
    ('Import-time credential access',
     'hostile/generated/hashicorp-ci-adaptation/go-init-env-map-direct-ip.go',
     'objectives/exfiltration/http/environment::go-init-environ-json-direct-ip-upload', 5,
     ['notable/go-init-function-boundary/calls-in-main.go',
      'notable/generated/hashicorp-ci-adaptation/go-init-env-map-unrelated-json.go']),
    ('Encrypted embedded loader',
     'suspicious/go-split-embedded-loader/eval-v1.0.0.zip',
     'objectives/supply-chain/hidden-payload/encoding/encrypted::go-module-embedded-eval-and-decryption', 4,
     ['notable/go-split-embedded-loader/config-v1.0.0.zip',
      'notable/go-split-embedded-loader/test-only-v1.0.0.zip']),
    ('Gated runtime compilation',
     'hostile/samples/graphalgo-gated-loader.go',
     'objectives/execution/compile/runtime::go-gated-decrypt-and-run', 5,
     ['notable/go-deferred-unrelated-embed/loader.go']),
    ('Native download and launch',
     'hostile/go-http-temp-detached-dropper/dropper.go',
     'objectives/execution/payload/dropper/network::go-http-temp-detached-dropper', 5,
     ['notable/go-http-nonexec-startprocess-near-miss/download.go']),
    ('Scheduled persistence',
     'hostile/go-self-removing-cron-dropin/cron.go',
     'objectives/persistence/system/cron/job/hidden::go-self-removing-cron-dropin', 5,
     ['notable/go-cron-schedule-only/cron.go']),
    ('HTTP command and control',
     'hostile/generated/go-http-shell-variants/command-context-variant.go',
     'objectives/command-and-control/remote-command/http-poll::go-http-shell-command-agent', 5,
     ['suspicious/generated/go-http-shell-variants/command-context-rebound.go',
      'notable/go-http-health-server/health.go']),
]
TOOL_VERSION = 'metadata/build/config::go-generator-mutable-tool-version'
TEST_ENTRY = 'objectives/exfiltration/stealer/configuration/environment/build-hook::go-test-main-environment-http-body'
GLOBAL_UPLOAD = 'objectives/exfiltration/http/environment::go-package-initialization-data-upload'
GENERATOR_BUILD_INPUT = 'metadata/build/config::go-generator-build-input-in-fixtures'
CI_BUILD_INPUT = 'objectives/supply-chain/trojanized/ci-pipeline/github-actions::gha-go-build-input-in-fixtures'
CI_PROXY_TRUST = 'objectives/supply-chain/trojanized/ci-pipeline/github-actions::gha-go-network-proxy-without-sumdb'
WORKSPACE_REPLACEMENT = 'objectives/supply-chain/impersonation/typosquat::go-workspace-lookalike-replacement'
GENERATOR_CONTROLS = [
    'notable/go-generator-build-input/checked-in-tool.go',
    'notable/go-generator-build-input/unrelated-argument.go',
]
CI_PROXY_CONTROLS = [
    'baseline/go-ci-module-trust/offline.yml',
    'notable/go-ci-module-trust/private-only.yml',
    'notable/go-ci-module-trust/separate-steps.yml',
]
VARIANTS = [
    ('Mutable generator target', 'notable/go-generator-version/rolling.go', TOOL_VERSION, 3,
     ['notable/go-generator-version/pinned.go']),
    ('Aliased generator target', 'notable/go-generator-version/alias.go', TOOL_VERSION, 3,
     ['notable/go-generator-version/pinned.go']),
    ('TestMain calls upload helper', 'suspicious/go-audit-test-entry/runner_test.go', TEST_ENTRY, 4,
     ['suspicious/go-audit-test-helper/runner_test.go', 'notable/go-audit-test-status/runner_test.go']),
    ('Global initializer calls sibling helper',
     'suspicious/go-global-initializer-upload/global-v1.0.0.zip', GLOBAL_UPLOAD, 4,
     ['notable/go-global-initializer-upload/constant-v1.0.0.zip',
      'notable/go-global-initializer-upload/different-platforms-v1.0.0.zip']),
    ('Generator toolchain wrapper', 'suspicious/go-generator-build-input/wrapper.go',
     GENERATOR_BUILD_INPUT, 4, GENERATOR_CONTROLS),
    ('Generator source overlay via alias', 'suspicious/go-generator-build-input/overlay.go',
     GENERATOR_BUILD_INPUT, 4, GENERATOR_CONTROLS),
    ('CI flags select an alternate manifest', 'suspicious/go-ci-module-trust/alternate-manifest.yml',
     CI_BUILD_INPUT, 4, ['baseline/go-ci-module-trust/normal-flags.yml']),
    ('CI workflow module proxy settings', 'suspicious/go-ci-module-trust/workflow.yml',
     CI_PROXY_TRUST, 4, CI_PROXY_CONTROLS),
    ('CI job module proxy settings', 'suspicious/go-ci-module-trust/job.yml',
     CI_PROXY_TRUST, 4, CI_PROXY_CONTROLS),
    ('CI step module proxy settings', 'suspicious/go-ci-module-trust/step.yml',
     CI_PROXY_TRUST, 4, CI_PROXY_CONTROLS),
    ('Workspace redirects to lookalike host', 'suspicious/go-workspace-lookalike-replace/go.work',
     WORKSPACE_REPLACEMENT, 4, ['notable/go-workspace-known-replace/go.work']),
]


def fixture(relative):
    return ROOT / 'testdata' / relative


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cleave', default='cleave')
    parser.add_argument('--atomscan', help='Also report offline policy decisions')
    args = parser.parse_args()

    cases = AUDIT + VARIANTS
    paths = list(dict.fromkeys(fixture(path) for _, positive, _, _, controls in cases
                               for path in [positive, *controls]))
    output = subprocess.check_output(
        [args.cleave, '--traits-dir', str(ROOT), '--format', 'json', *map(str, paths)],
        text=True,
    )
    reports = {}
    # Rust emits newline-delimited JSON. Unicode separators within a JSON
    # string are part of that record.
    for report in map(json.loads, output.strip('\n').split('\n')):
        members = report['files']
        findings = {}
        for member in members:
            for trait in member.get('traits', []):
                found = findings.get(trait['id'], 0)
                findings[trait['id']] = max(found, trait['crit'])
        reports[Path(members[0]['path'])] = findings

    for scenario, positive, rule, severity, controls in cases:
        actual = reports[fixture(positive)].get(rule)
        if actual != severity:
            raise SystemExit(f'{scenario}: expected {rule} at {severity}, got {actual}')
        for control in controls:
            if rule in reports[fixture(control)]:
                raise SystemExit(f'{scenario}: {rule} matched control {control}')
    print(f'Validated {len(cases)} checks over {len(paths)} Go supply-chain fixtures')

    if args.atomscan:
        positives = [str(fixture(positive)) for _, positive, *_ in cases]
        env = dict(os.environ, CLEAVE_TRAITS_DIR=str(ROOT), SCAN_NO_ANALYSIS_CACHE='1')
        run = subprocess.run(
            [args.atomscan, '--offline', '--mode', 'slow', '--follow=none', '--format=json', *positives],
            env=env, text=True, stdout=subprocess.PIPE,
        )
        if run.returncode not in (0, 1, 2):
            raise SystemExit(f'Atomscan exited with status {run.returncode}')
        decisions = {
            row['path']: row['decision']
            for row in map(json.loads, run.stdout.strip('\n').split('\n'))
        }
        for (scenario, _, _, severity, _), path in zip(cases, positives):
            print(f'{scenario}\tcrit {severity}\t{decisions[path]}')


if __name__ == '__main__':
    main()
