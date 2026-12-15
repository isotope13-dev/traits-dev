// Synthetic regression fixture: 32-bit read/write helpers over a memory
// primitive, followed by a swap of the script engine security manager.
function ExpCore() {
  this.arr = [];
}

ExpCore.prototype.read32 = function(addr) {
  return this.arr[1][addr];
};

ExpCore.prototype.write32 = function(addr, value) {
  this.arr[1][addr] = value;
};

ExpCore.prototype.patchSecurityManager = function(engineAddr) {
  var original = this.read32(engineAddr + 0x21c);
  this.write32(engineAddr + 0x21c, original + 0x28);
  return original;
};
