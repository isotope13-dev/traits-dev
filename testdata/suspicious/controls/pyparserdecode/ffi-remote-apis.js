const ffi = require("koffi");
const module32 = ffi.load("kernel32.dll");
const WriteProcessMemory = module32.func("bool WriteProcessMemory(void*, void*, void*, size_t, void*)");
const CreateRemoteThread = module32.func("void* CreateRemoteThread(void*, void*, size_t, void*, void*, uint32_t, void*)");
WriteProcessMemory(handle, region, bytes, bytes.length, null);
CreateRemoteThread(handle, null, 0, region, null, 0, null);
