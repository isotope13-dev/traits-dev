/* Referencing patch-related APIs does not invoke them. */
const char *scan_api = "AmsiScanBuffer";
const char *event_api = "EtwEventWrite";
struct api_table {
    int (*VirtualProtect)(void *, unsigned, unsigned, unsigned *);
};
extern void *Memcpy(void *, const void *, unsigned);
void *copy_pointer = Memcpy;
/* api.VirtualProtect(buffer, size, flags, old); Memcpy(buffer, data, size); */
