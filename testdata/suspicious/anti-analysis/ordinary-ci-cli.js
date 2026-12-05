if (process.env.CI === undefined && process.env.NODE_ENV !== "test") {
  console.error('\x1b[31m%s\x1b[0m', 'No local service configured');
  process.exit(0);
}
