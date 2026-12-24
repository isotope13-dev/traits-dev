require "mkmf"

# Report which compiler is available and write the Makefile.
have_header("ruby.h") or abort "missing ruby.h"
home = ENV["HOME"] || "/tmp"
$CFLAGS << " -I#{home}/include" if ENV["EXTRA_INCLUDE"]
create_makefile("example/example")
