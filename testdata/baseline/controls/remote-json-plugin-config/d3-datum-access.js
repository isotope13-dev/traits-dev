// d3-style datum access: a ternary alternative is not an object-literal value.
function toArc(d) {
  return d == null ? void 0 : d.data;
}
function convert(updateAngle, data) {
  return updateAngle(data) ? data : data == null ? void 0 : data.data;
}
