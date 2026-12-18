// Near miss: one base64 decode and an immediate Function call, with no
// nested decode feeding the Function body.
const text = atob('Y21WMGRYSnVJREU9');
const fn = Function('return this')();
module.exports = { text, fn };
