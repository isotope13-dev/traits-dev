// Bracket-keyed options with benign values: not a public repo or detached child.
const repoOptions = {["private"]: !0, ["auto_init"]: !1};
const requestOptions = {["method"]: "GET", ["headers"]: {}, ["body"]: "{}"};
console.log(repoOptions, requestOptions);
