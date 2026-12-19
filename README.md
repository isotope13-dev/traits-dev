# Atomdrift traits

The rules behind [cleave](https://github.com/atomdrift-project/cleave) and
[Atomdrift Scan](https://github.com/atomdrift-project/scan): YAML and YARA
that name what a program can do, from opening a socket to installing
persistence.

Every rule has one home in the tree:

| Directory | What its rules claim | Example |
| --- | --- | --- |
| `objectives/` | A plausible attack purpose | A ransom demand |
| `micro-behaviors/` | A capability, or a clue to one | A crypto dependency |
| `metadata/` | A property with no behavioral implication | ELF class |
| `well-known/` | The identity of a widely known project's own file | libcrypto |
| `third-party/` | YARA rules collected from other projects | |

[TAXONOMY.md](TAXONOMY.md) explains where a rule belongs, and
[RULES.md](RULES.md) documents the rule language.

## Use the rules

You don't need this repository to use the rules. cleave and atomscan install
them and keep them current on their own:

```bash
cleave rules update
atomscan rules update
```

## Run your own checkout

If you want to change a rule, or run rules that have not been released yet,
point either tool at a checkout. It overrides the installed rules:

```bash
git clone https://github.com/atomdrift-project/traits.git

cleave --traits-dir traits FILE
CLEAVE_TRAITS_DIR=$PWD/traits atomscan --no-update FILE
```

For mobile incident response, see [Android messaging exploit detection](docs/android-messaging-exploit-detection.md)
for the captured artifacts and runtime telemetry these traits can inspect.

## Contribute

We accept changes: a fix for a false positive, a rule for something we
missed, a better description. Open a pull request here.

This repository is published from an upstream staging tree. We commit accepted
changes there first and they flow down to this repository, so expect your
change to arrive with a later rules release. Until it does, your own checkout
keeps working.

If you would rather report a wrong verdict than fix it, see
[Fixing a wrong verdict](https://github.com/atomdrift-project/scan/blob/main/docs/wrong-verdicts.md).

Before you open a pull request, run `make validate`.

## Validation

```bash
make validate                  # reuse unchanged successful validation
make validate-uncached         # fresh fixture analysis
make validate-profile          # uncached phase, fixture, and rule timings
make validate-profile SLOW_RULE_MS=100
make test-supply-chain-regressions # assert findings on supply-chain fixtures
make test-supply-chain-policy      # also assert default atomscan decisions
```

Run validation from the complete traits checkout so cross-directory references,
selectors, and path-based exemptions see the whole registry. During editing,
use `cleave --traits-dir . test-rules --rules "$rule_id" FILE` on changed rules
and affected consumers with a positive case and a near miss. Finish standalone
changes with `make validate`. If an unrelated failure also reproduces on the
unchanged base, record the base revision, diagnostic, and affected path
separately so the validation result stays clear.

The performance targets are under 2 seconds cached and under 60 seconds
uncached. Use a release cleave build; the Makefile prefers the sibling
checkout's `target/release/cleave`. Rebuild after changing cleave or its
dependencies so validation exercises the updated engine.

The full-validation cache verifies rule and fixture contents, severity labels,
directory layout, validation settings, and the linked engine's identity on
every run. Changes invalidate it even when file sizes and timestamps stay
the same. Failed or interrupted runs do not populate it. Profiling bypasses
this cache and reports aggregate trait costs, including Tree-sitter queries;
`--verbose` also computes a separate, expensive fixture-overlap diagnostic.
Relative AST cost outliers are confirmed with bounded repeated measurements
on the same input. Real persistent outliers, the original whole-rule time
limit, and query-budget exhaustion remain validation failures.

## Fixtures

Every regular file under `testdata/hostile/`, `suspicious/`, `notable/`, or
`baseline/` is a fixture. Its first directory declares its exact highest
finding severity, including archive members and decoded payloads; baseline
allows baseline, component, or no findings. Subdirectories are organizational.
Other files and symlinks under `testdata/` fail validation before rule loading
or cache reuse. Keep notes, scripts, manifests of test expectations, and scan
receipts outside that tree.

Fixtures may occupy at most **500 KiB on disk**. Inputs above **20 KiB** must
use **XZ storage compression**. Files under
`testdata/<severity>/does-nothing/` are exempt from both limits. Validation
removes exactly one final `.xz` storage layer before analysis and preserves
the logical filename; an actual XZ-format sample is stored as `sample.xz.xz`.

Add an input without a shared manifest or overwriting another writer's file:

```bash
scripts/add-fixture /path/to/sample.py testdata/hostile/generated/example/sample.py
make validate
```

The helper applies the storage policy and publishes the complete file
atomically. Choose the expected severity yourself; it does not learn or bless
an observed verdict. See the
[no-op fixture builders](scripts/fixture-builders/does-nothing/README.md).

## License

See [LICENSE](LICENSE) for the license covering this copy of the rules (Apache
License 2.0 in the public `atomdrift-project/traits` repository and `oss` feed;
commercial license in private repositories and paid feeds). Rules under
`third-party/` come from other projects; check each directory for its license.
