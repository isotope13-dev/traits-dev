/* Benign: ordinary pselect event loop and PI mutex use, no requeue. */
#include <sys/select.h>
#include <pthread.h>
static pthread_mutex_t m = PTHREAD_MUTEX_INITIALIZER;
int serve(int listen_fd) {
  fd_set rd, wr, ex;
  FD_ZERO(&rd); FD_SET(listen_fd, &rd);
  pthread_mutex_lock(&m);
  int n = pselect(listen_fd + 1, &rd, &wr, &ex, 0, 0);
  pthread_mutex_unlock(&m);
  return n;
}
