// Synthetic P/Invoke declaration only; inert, never calls the API.
using System;
using System.Runtime.InteropServices;

namespace Synthetic
{
    public static class ProfileApi
    {
        [DllImport("wlanapi.dll")]
        public static extern int WlanSetProfileEapXmlUserData(
            IntPtr client, Guid guid, string profile, uint flags, string xml, IntPtr reserved);
    }
}
