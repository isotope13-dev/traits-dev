#include <sys/mman.h>
void allow_execution(void *page) {
 mprotect(page, 4096, PROT_READ | PROT_WRITE | PROT_EXEC);
}
