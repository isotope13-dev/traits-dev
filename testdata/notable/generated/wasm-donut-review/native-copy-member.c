struct api_table {
    int (*VirtualProtect)(void *, unsigned, unsigned, unsigned *);
};
extern void *Memcpy(void *, const void *, unsigned);
void copy_page(struct api_table *api, void *dst, const void *src, unsigned n) {
    unsigned old;
    api->VirtualProtect(dst, n, 4, &old);
    Memcpy(dst, src, n);
    api->VirtualProtect(dst, n, old, &old);
}
