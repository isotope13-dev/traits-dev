// Minimal XML element stub: unsupported DOM accessors throw so callers notice.
function XMLElement(name) {
  this.name = name;
}
XMLElement.prototype.debugInfo = function () {
  return " (element " + this.name + ")";
};
Object.defineProperty(XMLElement.prototype, "localName", {
  get: function () { return this.name; }
});
Object.defineProperty(XMLElement.prototype, "id", {
  get: function () {
    throw new Error("This DOM method is not implemented." + this.debugInfo());
  }
});
module.exports = { XMLElement: XMLElement };
