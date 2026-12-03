function takeOption(args, name) {
  const flag = `--${name}`;
  const idx = args.indexOf(flag);
  if (idx < 0) return;
  const value = args[idx + 1];
  if (value === undefined || value.startsWith('--')) {
    console.error(`Option ${flag} requires a value.`);
    process.exit(1);
  }
  return value;
}
