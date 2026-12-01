const out = execFileSync("sqlite3", [
  dbPath,
  "select value from ItemTable where key='cursorAuth/accessToken';",
]);
