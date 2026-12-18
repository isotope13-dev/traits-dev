const loneSurrogate = /[\uD800-\uDBFF]/;
const result = { value: "x" };
const surrogate = loneSurrogate.exec(result.value);
const re = /a/;
re.exec(data.input);
re.exec(result.value);
/abc/.exec(result.stderr);
FLOW_PRAGMA_REGEX.exec(comment.value);
