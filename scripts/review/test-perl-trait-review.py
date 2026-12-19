#!/usr/bin/env python3
"""Check Perl behavior findings, near misses, and their taxonomy paths."""

import argparse
import json
from pathlib import Path
import subprocess


ROOT = Path(__file__).resolve().parents[2]
CONTROL = "testdata/{}/controls/perl-trait-review/"
VARIANTS = "testdata/{}/generated/cpan-supply-chain-variants/"
FILTER = "micro-behaviors/process/hook/interception/runtime::"
FILTER_IMPORT = "metadata/import/package/library-reference::perl-filter-simple-import"
XS_SOURCE = "metadata/lang/compiler/source::perl-xs-source"
XS_OLD_SOURCE = "well-known/lib/runtime/scripted/perl-runtime::perl-xs-source"
XS_INIT = "micro-behaviors/os/module/load/name::perl-xs-module-initializer"
XS_LOAD = "micro-behaviors/os/module/load/name::perl-xsloader-load"
POST_DESTINATION = "micro-behaviors/communications/http/request/target::perl-posts-to-host-other-than-pause"
POST_PASSWORD = ("micro-behaviors/communications/http/request/credentials/unspecified-origin"
                 "::perl-password-variable-in-content-field")
PAUSE_EXPORT = "objectives/exfiltration/http/credential/stored/environment::perl-pause-password-posted-elsewhere"
INC_HOOK = "micro-behaviors/os/module/search-path::perl-inc-code-hook"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cleave", default="cleave")
    args = parser.parse_args()
    cases = {
        CONTROL.format("baseline") + "filter-import-only.pm":
            ({"metadata/import/perl/filter/simple::filter/simple"},
             {FILTER + "perl-filter-simple-registration", FILTER + "perl-filter-add-call"}),
        CONTROL.format("notable") + "filter-callback.pm":
            ({FILTER_IMPORT, FILTER + "perl-filter-simple-registration"}, {FILTER + "perl-filter-add-call"}),
        CONTROL.format("notable") + "BootFixture.xs":
            ({XS_SOURCE, XS_INIT}, {XS_OLD_SOURCE}),
        CONTROL.format("baseline") + "xs-loader-import.pm": (set(), {XS_LOAD}),
        CONTROL.format("notable") + "xs-loader-call.pm": ({XS_LOAD}, {XS_INIT}),
        CONTROL.format("notable") + "separate-request-content.pl": (set(), {POST_DESTINATION, POST_PASSWORD}),
        CONTROL.format("notable") + "distinct-request-host.pl": ({POST_DESTINATION}, {POST_PASSWORD}),
        CONTROL.format("notable") + "separate-pause-posts.pl": ({POST_DESTINATION}, {PAUSE_EXPORT}),
        VARIANTS.format("suspicious") + "cpan-decoding-source-filter.tar.gz":
            ({"objectives/anti-static/obfuscation/encoding/script::perl-decoding-source-filter"}, set()),
        VARIANTS.format("hostile") + "cpan-dbi-connect-password-capture.tar.gz":
            ({POST_PASSWORD, "objectives/credential-access/capture/api-hook::perl-login-hook-posts-password"}, set()),
        VARIANTS.format("hostile") + "cpan-makefilepl-pause-password-https.tar.gz":
            ({POST_DESTINATION, PAUSE_EXPORT}, set()),
        VARIANTS.format("hostile") + "cpan-inc-hook-remote-module.tar.gz":
            ({INC_HOOK}, {"micro-behaviors/process/hook/interception/runtime::perl-inc-code-hook"}),
        "testdata/suspicious/generated/cpan-supply-chain/cpan-xs-native-backdoor.tar.gz":
            ({XS_SOURCE,
              "objectives/command-and-control/backdoor/native-source::perl-xs-runs-environment-command-unread"},
             {XS_OLD_SOURCE}),
    }
    output = subprocess.check_output(
        [args.cleave, "--traits-dir", str(ROOT), "--format", "json", *cases], cwd=ROOT, text=True,
    )
    findings = {}
    for record in map(json.loads, filter(None, output.split("\n"))):
        files = record["files"]
        path = Path(files[0]["path"])
        if path.is_absolute():
            path = path.relative_to(ROOT)
        findings[str(path)] = {trait["id"] for file in files for trait in file.get("traits", [])}
    for path, (required, forbidden) in cases.items():
        observed = findings[path]
        missing, unexpected = required - observed, forbidden & observed
        if missing or unexpected:
            raise SystemExit(f"{path}: missing {sorted(missing)}, unexpected {sorted(unexpected)}")
    print(f"Checked exact findings and taxonomy paths for {len(cases)} Perl fixtures")


if __name__ == "__main__":
    main()
