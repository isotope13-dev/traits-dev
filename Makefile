CLEAVE ?= $(if $(wildcard ../cleave/target/release/cleave),../cleave/target/release/cleave,cleave)
# Honor the selected engine in helpers that consume CLEAVE from the environment.
export CLEAVE
# Prefer the installed CLI; fall back to a sibling cleave checkout's build.
# `go run github.com/atomdrift-project/cleave/tools/yara-update@latest` does not
# work today: that directory declares `module yara-update`, so the import path
# the repo layout implies isn't the module's own path.
YARA_UPDATE ?= $(if $(shell command -v yara-update 2>/dev/null),yara-update,$(abspath ../cleave/tools/yara-update/yara-update))

.PHONY: validate validate-uncached validate-profile yara-update install-precommit test-vsix-withdrawal test-vsix-marketplace-fetch test-bound-opener test-python-openers test-xpi-triage-good test-swift-triage-good

# Offline dependency/registry regressions, including a consuming VSIX. Uses
# synthetic provider responses in its own cache; never runs package code.
ATOMSCAN ?= ../scan/target/release/atomscan
WITHDRAWAL_TEST_WORK ?= $(CURDIR)/.triage-work/vsix-withdrawal-regression
test-vsix-withdrawal:
	python3 scripts/review/test-vsix-withdrawal.py --atomscan "$(ATOMSCAN)" --cleave "$(CLEAVE)" --work-dir "$(WITHDRAWAL_TEST_WORK)"

.PHONY: test-supply-chain-regressions test-supply-chain-policy test-javascript-remote-execution test-javascript-remote-execution-scan
test-supply-chain-regressions:
	python3 scripts/review/test-supply-chain-regressions.py --cleave "$(CLEAVE)"

test-supply-chain-policy:
	python3 scripts/review/test-supply-chain-regressions.py --cleave "$(CLEAVE)" --atomscan "$(ATOMSCAN)"

.PHONY: test-reverse-shell-blocking
test-reverse-shell-blocking:
	python3 scripts/review/test-reverse-shell-blocking.py --atomscan "$(ATOMSCAN)"

.PHONY: test-cpan-release-review
test-cpan-release-review:
	python3 scripts/review/test-cpan-release-review.py --atomscan "$(ATOMSCAN)"

.PHONY: test-perl-trait-review
test-perl-trait-review:
	python3 scripts/review/test-perl-trait-review.py --cleave "$(CLEAVE)"

test-javascript-remote-execution:
	python3 scripts/review/test-javascript-remote-execution.py --cleave "$(CLEAVE)"

test-javascript-remote-execution-scan:
	python3 scripts/review/test-javascript-remote-execution.py --cleave "$(CLEAVE)" --atomscan "$(ATOMSCAN)"

.PHONY: test-f4-encoded-commands
test-f4-encoded-commands:
	python3 scripts/review/test-f4-encoded-commands.py --atomscan "$(ATOMSCAN)"

# LLM=https://llm.example/v1 also asserts default-budget blocking.
.PHONY: test-f5-shell-blocking
test-f5-shell-blocking:
	python3 scripts/review/test-f5-shell-blocking.py --atomscan "$(ATOMSCAN)" $(if $(LLM),--llm "$(LLM)")

VSIX_MARKETPLACE_TEST_WORK ?= $(CURDIR)/.triage-work/vsix-marketplace-fetch
test-vsix-marketplace-fetch:
	python3 scripts/review/test-vsix-marketplace-fetch.py --atomscan "$(ATOMSCAN)" --work-dir "$(VSIX_MARKETPLACE_TEST_WORK)"

test-bound-opener:
	python3 scripts/review/test-bound-opener.py

test-python-openers:
	python3 scripts/review/test-python-openers.py

.PHONY: test-go-handler-command-context
test-go-handler-command-context:
	python3 scripts/review/test-go-handler-command-context.py

.PHONY: test-openssl-aes-direction
test-openssl-aes-direction:
	python3 scripts/review/test-openssl-aes-direction.py

test-xpi-triage-good:
	python3 scripts/review/test-xpi-triage-good.py --cleave "$(CLEAVE)"

test-swift-triage-good:
	python3 scripts/review/test-swift-triage-good.py --cleave "$(CLEAVE)"

.PHONY: test-npm-triage-good
test-npm-triage-good:
	python3 scripts/review/test-npm-triage-good.py --cleave "$(CLEAVE)"

.PHONY: test-npm-improve
test-npm-improve:
	python3 scripts/review/test-npm-improve.py --cleave "$(CLEAVE)"

.PHONY: test-npm-triage-bad
test-npm-triage-bad:
	python3 scripts/review/test-npm-triage-bad.py --cleave "$(CLEAVE)"

.PHONY: test-npm-bad-improve
test-npm-bad-improve:
	python3 scripts/review/test-npm-bad-improve.py --cleave "$(CLEAVE)"

.PHONY: test-nupkg-triage-good
test-nupkg-triage-good:
	python3 scripts/review/test-nupkg-good-triage.py --cleave "$(CLEAVE)"

.PHONY: test-nupkg-improve
test-nupkg-improve:
	python3 scripts/review/test-nupkg-improve.py --cleave "$(CLEAVE)"

.PHONY: test-nupkg-triage-bad test-nupkg-host-query
test-nupkg-triage-bad:
	python3 scripts/review/test-nupkg-bad-triage.py --cleave "$(CLEAVE)"

test-nupkg-host-query:
	python3 scripts/review/test-nupkg-host-query.py --cleave "$(CLEAVE)"

.PHONY: test-swift-archive-improve
test-swift-archive-improve:
	python3 scripts/review/test-swift-archive-improve.py --cleave "$(CLEAVE)"

# Rule validation.
#
# Validate each fixture independently, including byte-identical files whose
# names select different traits (for example, build.rs versus lib.rs).
# Reports are keyed on content, filename/type, analysis options, engine build,
# and trait content, with path-equivalence checks before reuse. Reuse unchanged
# successful full-validation results for iteration. A fresh run measures rule
# costs without analysis-report reuse; --soft reports performance issues without
# failing. Every classified fixture also supplies a measured cost probe.
# validate-uncached forces a fresh measured pass.
validate:
	$(CLEAVE) --traits-dir . validate

validate-uncached:
	CLEAVE_SKIP_CACHE=1 $(CLEAVE) --traits-dir . validate

# Aggregate regex/Tree-sitter trait costs and slow fixtures. Avoid --verbose:
# it also computes the expensive, unrelated fixture-overlap diagnostic.
# Requires cleave's validate scan-stat reporting; output goes to stderr.
SLOW_RULE_MS ?= 500
validate-profile:
	CLEAVE_SKIP_CACHE=1 CLEAVE_TRAIT_TIMING=1 CLEAVE_PHASE_STATS=1 RUST_LOG=cleave=info $(CLEAVE) --slow-rule-ms $(SLOW_RULE_MS) --traits-dir . validate

# Fetch the latest third-party rule sources. cleave compiles YARA rules itself
# and caches them per host; compiled rules are never shipped in a bundle.
yara-update:
	cd third-party && "$(YARA_UPDATE)"

install-precommit:
	cp scripts/pre-commit .git/hooks/pre-commit
	chmod +x .git/hooks/pre-commit
	@echo "Pre-commit hook installed."

.PHONY: test-lua-triage-good
test-lua-triage-good:
	python3 scripts/review/test-lua-triage-good.py --cleave "$(CLEAVE)"

.PHONY: test-lua-triage-bad
test-lua-triage-bad:
	python3 scripts/review/test-lua-triage-bad.py --cleave "$(CLEAVE)"

.PHONY: test-lua-bad-improve
test-lua-bad-improve:
	python3 scripts/review/test-lua-bad-improve.py --cleave "$(CLEAVE)"

.PHONY: test-lua-generated-source
test-lua-generated-source:
	python3 scripts/review/test-lua-generated-source.py --cleave "$(CLEAVE)"

.PHONY: test-lua-process-configuration
test-lua-process-configuration:
	python3 scripts/review/test-lua-process-configuration.py --cleave "$(CLEAVE)"

.PHONY: test-local-command-taxonomy
test-local-command-taxonomy:
	python3 scripts/review/test-local-command-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-remote-admin-taxonomy
test-remote-admin-taxonomy:
	python3 scripts/review/test-remote-admin-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-shortcut-target-taxonomy
test-shortcut-target-taxonomy:
	python3 scripts/review/test-shortcut-target-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-process-start-taxonomy
test-process-start-taxonomy:
	python3 scripts/review/test-process-start-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-hidden-window-taxonomy
test-hidden-window-taxonomy:
	python3 scripts/review/test-hidden-window-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-shell-handler-taxonomy
test-shell-handler-taxonomy:
	python3 scripts/review/test-shell-handler-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-scanner-taxonomy-suppression
test-scanner-taxonomy-suppression:
	python3 scripts/review/test-scanner-taxonomy-suppression.py --cleave "$(CLEAVE)"

.PHONY: test-go-command-start
test-go-command-start:
	python3 scripts/review/test-go-command-start.py --cleave "$(CLEAVE)"

.PHONY: test-response-model-context
test-response-model-context:
	python3 scripts/review/test-response-model-context.py --cleave "$(CLEAVE)"

.PHONY: test-stream-cipher-taxonomy
test-stream-cipher-taxonomy:
	python3 scripts/review/test-stream-cipher-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-url-path-taxonomy
test-url-path-taxonomy:
	python3 scripts/review/test-url-path-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-memory-allocation-taxonomy
test-memory-allocation-taxonomy:
	python3 scripts/review/test-memory-allocation-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-child-process-taxonomy
test-child-process-taxonomy:
	python3 scripts/review/test-child-process-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-python-os-alias-taxonomy
test-python-os-alias-taxonomy:
	python3 scripts/review/test-python-os-alias-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-java-collection-exfiltration
test-java-collection-exfiltration:
	python3 scripts/review/test-java-collection-exfiltration.py --cleave "$(CLEAVE)"

.PHONY: test-process-config-taxonomy
test-process-config-taxonomy:
	python3 scripts/review/test-process-config-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-interpreter-input-taxonomy
test-interpreter-input-taxonomy:
	python3 scripts/review/test-interpreter-input-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-node-inline-taxonomy
test-node-inline-taxonomy:
	python3 scripts/review/test-node-inline-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-interpreter-config-taxonomy
test-interpreter-config-taxonomy:
	python3 scripts/review/test-interpreter-config-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-background-job-taxonomy
test-background-job-taxonomy:
	python3 scripts/review/test-background-job-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-python-inline-position
test-python-inline-position:
	python3 scripts/review/test-python-inline-position.py --cleave "$(CLEAVE)"

.PHONY: test-allocation-api-consumers
test-allocation-api-consumers:
	python3 scripts/review/test-allocation-api-consumers.py --cleave "$(CLEAVE)"

.PHONY: test-applescript-subject-taxonomy
test-applescript-subject-taxonomy:
	python3 scripts/review/test-applescript-subject-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-wsh-evidence-taxonomy
test-wsh-evidence-taxonomy:
	python3 scripts/review/test-wsh-evidence-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-gradle-command-taxonomy
test-gradle-command-taxonomy:
	python3 scripts/review/test-gradle-command-taxonomy.py --cleave "$(CLEAVE)"

.PHONY: test-script-automation-taxonomy
test-script-automation-taxonomy:
	python3 scripts/review/test-script-automation-taxonomy.py --cleave "$(CLEAVE)"
