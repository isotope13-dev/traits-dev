const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', helper], { windowsHide: true, encoding: 'utf8' });
return { ok: r.status === 0, out: `${r.stdout || ''}${r.stderr || ''}`.trim() };
