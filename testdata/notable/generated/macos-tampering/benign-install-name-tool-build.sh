#!/bin/sh
install_name_tool -change /opt/local/lib/libz.1.dylib @rpath/libz.1.dylib ./build/mytool
