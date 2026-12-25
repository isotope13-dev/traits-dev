var ranges = Process.enumerateRanges("r--");
ranges.forEach(function (range) {
  Memory.scan(range.base, range.size, "64 65 78 0a 30 33", { onMatch: function () {} });
});
