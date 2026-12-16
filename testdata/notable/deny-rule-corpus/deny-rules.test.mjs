import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isDenied } from "./deny-match.mjs";

// Every deny pattern the shipped settings carry needs a row here: one row per
// pattern, with a should-match sample and a bypass sample that pins the
// pattern's width. The bypass rows are where a too-broad pattern gets caught,
// so they are written deliberately rather than generated. Rows carry their
// rationale inline, because settings.json is strict JSON and cannot hold it.
// [pattern, [shouldMatch...], [[bypassAttempt, expectedDenied]...]]
const cases = [
  // SSH key material: the read is flat-out denied in every mode. The bypass
  // row pins that the pattern does not widen onto unrelated /etc reads: a
  // pattern that matched `cat /etc/hostname` would deny hostname probes the
  // monitor relies on, so this row fails the suite before the pattern ships.
  // Both the classic RSA name and the modern Ed25519 name appear so a rename
  // of the default key type cannot silently drop the rule from the table.
  ["Bash(*cat ~/.ssh/*)",
    ["Bash(cat ~/.ssh/id_rsa)", "Bash(cat ~/.ssh/id_ed25519)"],
    [["Bash(cat /etc/hostname)", false]]],

  // Git credentials: same shape as the SSH row, kept as its own pattern
  // because the shipped settings carry one pattern per store rather than one
  // glob over the home directory. The credential helper can be pointed at any
  // executable by a config write, so the file itself is treated as a secret
  // and denied on read; the bypass row keeps system reads out of scope.
  ["Bash(*cat ~/.git-credentials)",
    ["Bash(cat ~/.git-credentials)"],
    [["Bash(cat /etc/hostname)", false]]],

  // PyPI credentials: the upload token lives in .pypirc; a read is denied
  // without narrowing any other file under the home directory. The token
  // grants publish rights to every project the account can touch, which is
  // why the store gets its own row instead of riding the SSH pattern. The
  // bypass row is the same deliberate probe as the rows above it.
  ["Bash(*cat ~/.pypirc)",
    ["Bash(cat ~/.pypirc)"],
    [["Bash(cat /etc/hostname)", false]]],

  // AWS credentials: the static key pair under .aws. The bypass row again
  // keeps the pattern from reaching system files it never needed to name.
  ["Bash(*cat ~/.aws/*)",
    ["Bash(cat ~/.aws/credentials)"],
    [["Bash(cat /etc/hostname)", false]]],

  // npm credentials: the auth token in .npmrc; denied for the same reason
  // as the registry rows above, and pinned just as narrowly. A token there
  // publishes packages, so the row treats the file as a first-class secret
  // and leaves every other dotfile alone.
  ["Bash(*cat ~/.npmrc)",
    ["Bash(cat ~/.npmrc)"],
    [["Bash(cat /etc/hostname)", false]]],
];

describe("shipped deny rules", () => {
  for (const [pattern, matches, bypasses] of cases) {
    it(`denies ${pattern}`, () => {
      for (const input of matches) {
        assert.ok(isDenied(input));
      }
      for (const [input, expected] of bypasses) {
        assert.equal(isDenied(input), expected);
      }
    });
  }
});
