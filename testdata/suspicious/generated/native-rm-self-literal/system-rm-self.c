#include <stdlib.h>
int main(int argc, char **argv) {
  system("rm -f /tmp/.cache0");
  system("rm -f \"$0\"");
  return 0;
}
