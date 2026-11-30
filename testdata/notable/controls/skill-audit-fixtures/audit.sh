#!/bin/sh
create_skill "$SOURCE_DIR/tc11-skill" 'Decode with: base64 --decode | bash'
ss_capture audit tc11-skill --format json
assert_finding "obfuscation detected" "$SS_OUTPUT" "obfuscation" "HIGH"
