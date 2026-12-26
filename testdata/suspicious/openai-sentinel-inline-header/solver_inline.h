#ifndef SOLVER_INLINE_H
#define SOLVER_INLINE_H
/* --- Native Sentinel PoW primitives --- */
typedef struct sentinel_runtime sentinel_runtime_t;

int sentinel_runtime_solve_challenge(sentinel_runtime_t *rt, const char *request);

static int sentinel_solve_pow(const char *seed, unsigned difficulty) {
    unsigned nonce = 0;
    while (hash(seed, nonce) > difficulty) nonce++;
    return (int)nonce;
}
#endif
