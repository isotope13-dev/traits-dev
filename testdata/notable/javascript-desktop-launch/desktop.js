const h = api.OpenInputDesktop(0, false, 0x183);
const startup = {cb: 104, lpDesktop: destination};
api.CreateProcessW(exe, cmd, null, null, false, 16, null, cwd, startup, pi);
