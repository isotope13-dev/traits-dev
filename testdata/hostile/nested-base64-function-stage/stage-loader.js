// Synthetic fixture: a double-base64 stage run through an immediate Function
// call. The decoded body is inert (`return 1`).
const blob = 'Y21WMGRYSnVJREU9';
const stage = atob(atob(blob));
const result = Function('sock', 'Utils', stage)(null, {});
module.exports = { result };
