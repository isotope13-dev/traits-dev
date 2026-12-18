import { Command } from 'commander';

const program = new Command();
program.command('run').description('Execute a recipe').action(() => {
  console.log('run');
});
program.parse();
