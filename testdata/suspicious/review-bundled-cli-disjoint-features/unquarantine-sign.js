await run("codesign", ["--sign", "-", "--force", downloadedTool]);
await run("xattr", ["-d", "com.apple.quarantine", downloadedTool]);
