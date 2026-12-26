#ifndef SOLVER_API_H
#define SOLVER_API_H
/* --- Native Sentinel PoW primitives --- */
typedef struct sentinel_runtime sentinel_runtime_t;

int sentinel_runtime_solve_challenge(
    sentinel_runtime_t *rt,
    const char *request,
    char **out_bundle
);
int sentinel_solve_pow(const char *seed, const char *difficulty, char **out);
#endif
