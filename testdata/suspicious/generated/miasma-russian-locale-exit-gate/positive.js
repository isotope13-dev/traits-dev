const locale = Intl.DateTimeFormat().resolvedOptions().locale;
if (locale.toLowerCase()['startsWith']('ru')) process.exit(0);
