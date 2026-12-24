const program = require('commander');

function upload() {
  program
    .command('upload [environment]')
    //.option('--ens [ensDomain]', 'ENS domain to associate to')
    .option('--logfile [logfile]', 'filename to output logs')
    .action(() => {});
}

module.exports = upload;
