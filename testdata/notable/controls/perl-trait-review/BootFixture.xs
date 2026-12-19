#include "EXTERN.h"
#include "perl.h"
#include "XSUB.h"
static int initialized = 0;

MODULE = Fixture::Boot  PACKAGE = Fixture::Boot

BOOT:
    initialized = 1;
