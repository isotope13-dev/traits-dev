// api.OpenInputDesktop(0, false, 0x183);
const signature = 'CreateProcessW lpDesktop';
const unrelated = {lpDesktop: destination};
const startup = {cb: 104};
api.CreateProcessW(exe, cmd, null, null, false, 16, null, cwd, startup, pi);
