/* Generated xlat table excerpt: constants are asserted and stringified. */
#if defined(FUTEX_LOCK_PI) || (defined(HAVE_DECL_FUTEX_LOCK_PI) && HAVE_DECL_FUTEX_LOCK_PI)
static_assert((FUTEX_LOCK_PI) == (6), "FUTEX_LOCK_PI != 6");
#else
# define FUTEX_LOCK_PI 6
#endif
#if defined(FUTEX_WAIT_REQUEUE_PI) || (defined(HAVE_DECL_FUTEX_WAIT_REQUEUE_PI))
static_assert((FUTEX_WAIT_REQUEUE_PI) == (11), "FUTEX_WAIT_REQUEUE_PI != 11");
#endif
#if defined(FUTEX_CMP_REQUEUE_PI) || (defined(HAVE_DECL_FUTEX_CMP_REQUEUE_PI))
static_assert((FUTEX_CMP_REQUEUE_PI) == (12), "FUTEX_CMP_REQUEUE_PI != 12");
#endif
#define XLAT_VAL_6 ((unsigned) (FUTEX_LOCK_PI))
#define XLAT_STR_6 STRINGIFY(FUTEX_LOCK_PI)
 XLAT(FUTEX_LOCK_PI),
