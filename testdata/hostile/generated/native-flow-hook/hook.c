#include <signal.h>
#include <sys/mman.h>
void patch(void *page) {
  mprotect(page, 4096, PROT_READ | PROT_WRITE | PROT_EXEC);
  sigaction(SIGSEGV, &sa, 0);
  sa.sa_flags = SA_SIGINFO;
  TCBL->context.pc = target;
}
