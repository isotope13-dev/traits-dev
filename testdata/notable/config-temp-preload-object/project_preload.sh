#!/bin/sh
# Near miss: a test wrapper that preloads a library built inside the project.
LD_PRELOAD="$PWD/build/libshim.so" ./run-tests
