#include <pthread.h>
int main(void) { pthread_barrier_t b; return pthread_barrier_init(&b, 0, 2); }
