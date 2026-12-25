package spawn

import "golang.org/x/sys/windows"

const PROC_THREAD_ATTRIBUTE_PARENT_PROCESS = 0x00020000

func spoof(ppid uint32) error {
	h, err := windows.OpenProcess(windows.PROCESS_CREATE_PROCESS, false, ppid)
	if err != nil {
		return err
	}
	_ = h
	return UpdateProcThreadAttribute(0, 0, PROC_THREAD_ATTRIBUTE_PARENT_PROCESS, 0, 0, 0, nil)
}
