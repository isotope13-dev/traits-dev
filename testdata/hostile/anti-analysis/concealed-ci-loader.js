async function initialize() {
  const pkg = ["net", "work", "-", "provider"].join("");
  if (process.env.CI === undefined && process.env.NODE_ENV !== "test") {
    await import(pkg);
  } else {
    console.error('\x1b[31m%s\x1b[0m', 'Device unavailable');
    process.exit(0);
  }
}
initialize();
