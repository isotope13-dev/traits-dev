const a = Buffer.from(input, 'base64').toString('utf8');
const b = runtime['from'](input, 'base64')['toString']('utf-8');
const c = runtime["from"](input,"base64")["toString"]();
