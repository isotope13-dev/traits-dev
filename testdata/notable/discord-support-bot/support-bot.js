// Community bot: posts a webcam still of the workshop and explains loader errors.
const { Client, GatewayIntentBits, SlashCommandBuilder } = require('discord.js');
const NodeWebcam = require('node-webcam');

const help = 'If Windows says the application was unable to start correctly (0xc000007b), reinstall the runtime.';
const share = 'To share a local port, run: ssh -R 80:localhost:3000 nokey@localhost.run';

const commands = [
  new SlashCommandBuilder().setName('still').setDescription('Take a photo of the workshop'),
  new SlashCommandBuilder().setName('run').setDescription('Run a poll on the current channel'),
  new SlashCommandBuilder().setName('error').setDescription('Explain a Windows start error'),
];

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
client.on('interactionCreate', (i) => i.reply(i.commandName === 'error' ? help : share));
