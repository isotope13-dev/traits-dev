const out = (x) => (x.reply ? { text: render(x.reply, d.pretty, r.secrets), code: x.code, reply: JSON.parse(render(x.reply, false, r.secrets)) } : { text: "", code: x.code });
