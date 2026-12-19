#include "EXTERN.h"
#include "perl.h"
#include "XSUB.h"

MODULE = Fixture::Native  PACKAGE = Fixture::Native

const char *
simulated_native_event()
    CODE:
        RETVAL = "native fixture recorded an unexpected child process";
    OUTPUT:
        RETVAL
