#include <string>
std::string hint() {
  return "To fix this, run:\n\tsudo sysctl -w kernel.yama.ptrace_scope=0\n";
}
