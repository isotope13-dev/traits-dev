const evaluator = require("evaluator");
module.exports = { evaluator };

  default to `false`.
- ***eval*** (**default: "safe"**) - Script evaluation method.
  `safe`: In browser, it will use a minimal scripting engine which doesn't
  use `eval` or `Function` and satisfies Content Security Policy. In NodeJS,
  it has no effect and is equivalent to native as scripting is safe there.
  `native`: uses the native scripting capabilities. i.e. unsafe `eval` or
  `Function` in browser and `vm.Script` in nodejs. `false`: Disable JavaScript
  evaluation expressions and throw exceptions when these expressions are attempted.
  `callback [ (code, context) => value]`: A custom implementation which is called
