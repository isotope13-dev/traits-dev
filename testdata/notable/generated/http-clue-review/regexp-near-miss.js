const match = /hello/.exec(input);
const stdout = 'fixture';
fetch('http://127.0.0.1:8080', {method:'POST',body:JSON.stringify({output:stdout})});
