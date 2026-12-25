(function () {
  function dumpDex(addr) {
    var fileSize = Memory.readU32(addr.add(32));
    var path = "/data/local/tmp/unpack/classes_" + addr.toString(16) + ".dex";
    var f = new File(path, "wb");
    f.write(Memory.readByteArray(addr, fileSize));
    f.close();
  }
  Java.perform(function () {
    Process.enumerateRanges("r--").forEach(function (range) {
      Memory.scan(range.base, range.size, "64 65 78 0a 30 33", {
        onMatch: function (addr) { dumpDex(addr); }
      });
    });
  });
})();
