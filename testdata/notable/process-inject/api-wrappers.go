package example
const CREATE_SUSPENDED = 4
func VirtualAllocEx(h, a, s, f, p uintptr) uintptr { return 0 }
func WriteProcessMemory(h, a uintptr, b []byte) {}
func QueueUserAPC(a, t, d uintptr) {}
func ResumeThread(t uintptr) {}
func NtUnmapViewOfSection(h, a uintptr) {}
func SetThreadContext(t, c uintptr) {}
