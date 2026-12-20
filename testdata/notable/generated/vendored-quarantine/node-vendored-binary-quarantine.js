async function sd0(){ const K = r76.resolve(Pd2, "vendor", "ripgrep"); await S8("codesign", ["--sign", "-", K]); await S8("xattr", ["-d", "com.apple.quarantine", K]); }
