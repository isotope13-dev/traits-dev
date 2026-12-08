package example
const CREATE_SUSPENDED = 4
var help = `VirtualAllocEx(handle, 0, 4096)
WriteProcessMemory(handle, address, payload)
QueueUserAPC(address, thread, 0)
ResumeThread(thread)
NtUnmapViewOfSection(handle, address)
SetThreadContext(thread, ctx)`
