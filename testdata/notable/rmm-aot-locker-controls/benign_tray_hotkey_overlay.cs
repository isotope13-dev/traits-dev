using System;
using System.Runtime.InteropServices;
using System.Windows.Forms;

namespace ScreenSnipOverlay
{
    internal static class Native
    {
        public const int WM_HOTKEY = 0x0312;
        [DllImport("user32.dll")]
        public static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);
    }

    public class SnipOverlayForm : Form
    {
        private bool _exiting = false;

        public SnipOverlayForm()
        {
            FormBorderStyle = FormBorderStyle.None;
            TopMost = true;
            ShowInTaskbar = false;
        }

        protected override void OnLoad(EventArgs e)
        {
            base.OnLoad(e);
            Native.RegisterHotKey(Handle, 1, 0x0002u | 0x0001u, 0x53u);
        }

        protected override void OnFormClosing(FormClosingEventArgs e)
        {
            if (!_exiting)
            {
                e.Cancel = true;
                Hide();
            }
            base.OnFormClosing(e);
        }

        protected override void WndProc(ref Message m)
        {
            if (m.Msg == Native.WM_HOTKEY)
            {
                Show();
                return;
            }
            base.WndProc(ref m);
        }
    }
}
