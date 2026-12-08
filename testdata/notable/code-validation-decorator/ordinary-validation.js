// A request payload; this fixture is never executed.
fetch(baseUrl + "/api/v1/validate/code", {
  method: "POST",
  headers: {"Content-Type": "application/json"},
  body: JSON.stringify({code: "@staticmethod\ndef f(): pass"})
});
