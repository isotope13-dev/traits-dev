# Build-time hook: fetches the vendored source tarball into the build directory.
require "mkmf"
dest = ENV.fetch("DEST_DIR", "/tmp")
system("curl -fsSL -o #{dest}/src.tgz https://example.invalid/src.tgz")
create_makefile("widget/widget")
