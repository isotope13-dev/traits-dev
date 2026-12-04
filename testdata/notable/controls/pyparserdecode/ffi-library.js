const ffi = require("koffi");
const lib = ffi.load("kernel32.dll");
const load = lib.func("void* LoadLibraryA(str)");
load("helper.dll");
