struct data_event { unsigned int count; };
extern int bpf_probe_read_user(void *, int, const void *);
extern int SSL_read(void *, void *, int);
int trace(void *dst, const void *src) { return bpf_probe_read_user(dst, 32, src); }
