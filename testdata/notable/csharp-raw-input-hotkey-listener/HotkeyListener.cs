using System;
using System.Runtime.InteropServices;

class HotkeyListener
{
    [DllImport("user32.dll")] static extern bool RegisterRawInputDevices(RAWINPUTDEVICE[] devices, uint count, uint size);
    [DllImport("user32.dll")] static extern uint GetRawInputData(IntPtr raw, uint command, IntPtr data, ref uint size, uint headerSize);

    // Global hotkey: RIDEV_INPUTSINK receives keys while another window has focus.
    void Register(IntPtr hwnd)
    {
        var device = new RAWINPUTDEVICE { UsagePage = 1, Usage = 6, Flags = 0x100, Target = hwnd };
        RegisterRawInputDevices(new[] { device }, 1, (uint)Marshal.SizeOf(typeof(RAWINPUTDEVICE)));
    }

    void OnInput(IntPtr handle)
    {
        uint size = 0;
        GetRawInputData(handle, 0x10000003, IntPtr.Zero, ref size, 24);
        // Only the virtual-key code matters here: the hotkey table lookup.
        if (VirtualKeyPressed(0x71)) Console.WriteLine("F2 pressed");
    }

    bool VirtualKeyPressed(int vk) => false;
}
