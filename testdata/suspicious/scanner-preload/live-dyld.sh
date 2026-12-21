#!/bin/sh
export DYLD_INSERT_LIBRARIES=/tmp/x.dylib
exec /usr/bin/id
