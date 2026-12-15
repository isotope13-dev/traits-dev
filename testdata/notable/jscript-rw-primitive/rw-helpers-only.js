// Synthetic near miss: a binary record reader with 32-bit read and write
// helpers over an ArrayBuffer. No script-engine object is touched.
function RecordReader(buffer) {
  this.view = new DataView(buffer);
}

RecordReader.prototype.read32 = function(offset) {
  return this.view.getUint32(offset, true);
};

RecordReader.prototype.write32 = function(offset, value) {
  this.view.setUint32(offset, value, true);
};
