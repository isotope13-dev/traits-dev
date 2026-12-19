#include "EXTERN.h"
#include "perl.h"
#include "XSUB.h"

MODULE = Example::FastMath    PACKAGE = Example::FastMath

PROTOTYPES: DISABLE

int
add(a, b)
    int a
    int b
  CODE:
    RETVAL = a + b;
  OUTPUT:
    RETVAL
