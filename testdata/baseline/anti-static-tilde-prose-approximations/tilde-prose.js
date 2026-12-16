// Throughput notes from the fleet console: ~40ms to list 887 processes,
// ~160 characters of envelope per agent on real traffic, ~370 characters
// in the worst case, ~20-30 MiB of binary dirs per workspace, and the
// scrollback keeps ~50k lines before eviction.
function summarize(count) {
  return count > 0 ? "~" + count : "none";
}
