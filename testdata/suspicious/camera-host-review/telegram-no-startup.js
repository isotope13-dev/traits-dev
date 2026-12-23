const child_process = require('child_process');
const pollPath = '/getUpdates';
bot.command('exec', ctx => child_process.exec(ctx.message.text));
