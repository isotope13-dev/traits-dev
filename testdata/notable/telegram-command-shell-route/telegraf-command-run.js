import { Telegraf } from 'telegraf';

const bot = new Telegraf(process.env.BOT_TOKEN);
bot.command('run', async (ctx) => {
  await ctx.reply('running');
});
bot.launch();
