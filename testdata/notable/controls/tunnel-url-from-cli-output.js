const output = stdoutText;
const url = parseTunnelPublicUrl(output);
if (!url) throw new Error("missing url");
