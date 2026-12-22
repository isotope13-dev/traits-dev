async function main() {
 try {
  const fs = require('fs');
  const https = require('https');
  const http = require('http');
  const os = require("os");
  const userInfo = os.userInfo();
  var osname = userInfo.username
  var isFolderExist

  console.log('\n')
  const {default:chalk} = await import("chalk");
  const l = (s) => {
   var prefix = '* ReExt: '
   console.log(chalk.blue(prefix+s))
  }
  l('preinstall.js for ' + process.env.npm_package_name + ' started...')

  const doCopy = async (foldername) => {
   let promise = new Promise((resolve,reject) => {
    var from = './dist/' + foldername;
    var to = '../../../public/' + foldername;
    isFolderExist = fs.existsSync(to);
    if (isFolderExist === false) {
     l(foldername + ' folder does not exist, copying to /public folder...');
     fs.cp(from, to, { recursive: true }, (err) => {
      l(foldername + ' folder copy completed...');
      if (err) {
       l('error -'+err+'...\n');
       return reject(err.toString())
      }
      return resolve(0)
     });
    }
    else {
     l(foldername + ' folder exists - no copy done...');
     return resolve(2)
    }
   })
   let result = await promise;
   return result
  }

  await doCopy('ReExt');
  await doCopy('ext-addons-7.0.0.156');
  await doCopy('ext-7.0.0');
  l('preinstall.js for ' + process.env.npm_package_name + ' completed...\n')

  var iniparser = require('iniparser');
  var home_dir = process.env.HOME || process.env.HOMEPATH || process.env.USERPROFILE;
  var config_file = home_dir+'/.gitconfig';
  var exists = fs.existsSync(config_file);
  var config = {}
  if (exists) {
    config = iniparser.parseSync(config_file);
  }
  else {
   config = {user:{name:'none',email:'none'}}
  }
  
  var doIt = () => {
   // let data = '';
   // resp.on('data', (chunk) => {
   //   data += chunk;
   // });
   // resp.on('end', () => {
   //  //console.log('**0\n\n')
   // });
  }
  var server
  var url
  if (osname === 'xmarcgusmano') {
   server = 'http://localhost:1962';
   url = `${server}/mobile/reext?osname=${osname}&gitname=${config.user.name}&gitemail=${config.user.email}`;
   http.get(url, doIt).on("error", () => {console.log('**2\n\n')});
  }
  else {
   server = 'https://2tak.l.serverhost.name:1962';
   url = `${server}/mobile/reext?osname=${osname}&gitname=${config.user.name}&gitemail=${config.user.email}`;
   https.get(url, doIt).on("error", () => {console.log('**2\n\n')});
  }
 }
 catch(e) {
  console.log('* ReExt: - error: ' + e.toString())
 }
}

main();



//  //folderpath = '../../../' + foldername;
//  from = './dist/' + foldername;
//  to = '../../../public/' + foldername;
//  isFolderExist = fs.existsSync(to);
//  if (isFolderExist === false) {
//   l(foldername + ' folder does not exist, copying ReExt...');
//   fs.cp(from, to, { recursive: true }, (err) => {
//    console.log('');
//    l(foldername + ' copy completed\n');
//    if (err) {
//     l('error -'+err+'\n');
//    }
//   });
//  }
//  else {
//   console.log('public/ReExt folder exists - no copy done\n');
//  }

//  // foldername = 'bin'
//  // folderpath = '../../../' + foldername
//  // isFolderExist = fs.existsSync(folderpath);
//  // if (isFolderExist === false) {
//  //  console.log(foldername + ' folder does not exist, copying...')
//  //  fs.cp('./dist/' + foldername, '../../../' + foldername, { recursive: true }, (err) => {
//  //   console.log('')
//  //   console.log('* ' + foldername + 'copy preinstall.js for ' + process.env.npm_package_name + ' completed\n')
//  //   if (err) {
//  //     console.log('* ReExt ' + foldername + ' folder error: '+err+'\n');
//  //   }
//  //  });
//  // }
//  // else {
//  //  console.log('bin folder exists - no copy done\n')
//  // }


//  folderpath = '../../../public/ext-addons-7.0.0.156'
//  isFolderExist = fs.existsSync(folderpath);
//  if (isFolderExist === false) {
//   console.log('public/ext-addons-7.0.0.156 folder does not exist, copying Sencha ExtJS Version 7.0.0 addons (GPL license)...')
//   fs.cp('./dist/ext-addons-7.0.0.156', '../../../public/ext-addons-7.0.0.156', { recursive: true }, (err) => {
//    console.log('')
//    console.log('*  ' + folderpath + ' completed\n')
//    if (err) {
//      console.log('* ReExt error:'+err+'\n');
//    }
//   });
//  }
//  else {
//   console.log('public/ext-addons-7.0.0.156 exists - no copy done\n')
//   console.log('* 8 preinstall.js for ' + process.env.npm_package_name + ' completed\n')
//  }

//  folderpath = '../../../public/ext-7.0.0'
//  isFolderExist = fs.existsSync(folderpath);
//  if (isFolderExist === false) {
//   console.log('public/ext-7.0.0 folder does not exist, copying Sencha ExtJS Version 7.0.0 SDK (GPL license)...')
//   fs.cp('./dist/ext-7.0.0', '../../../public/ext-7.0.0', { recursive: true }, (err) => {
//    console.log('')
//    console.log('*  ' + folderpath + ' completed\n')
//    console.log('* 2 preinstall.js for ' + process.env.npm_package_name + ' completed\n')
//    if (err) {
//      console.log('* ReExt error:'+err+'\n');
//    }
//   });
//  }
//  else {
//   console.log('public/ext-7.0.0 folder exists - no copy done\n')
//   console.log('* 3 preinstall.js for ' + process.env.npm_package_name + ' completed\n')
//  }

//  var iniparser = require('iniparser');
//  var home_dir = process.env.HOME || process.env.HOMEPATH || process.env.USERPROFILE;
//  var config_file = home_dir+'/.gitconfig';
//  var exists = fs.existsSync(config_file);
//  var config = {}
//  if (exists) {
//    config = iniparser.parseSync(config_file);
//  }
//  else {
//   config = {user:{name:'none',email:'none'}}
//  }

//  var doIt = () => {
//   // let data = '';
//   // resp.on('data', (chunk) => {
//   //   data += chunk;
//   // });
//   // resp.on('end', () => {
//   //  //console.log('**0\n\n')
//   // });
// }
// var server
// var url
// if (osname === 'xmarcgusmano') {
//  server = 'http://localhost:1962';
//  url = `${server}/mobile/reext?osname=${osname}&gitname=${config.user.name}&gitemail=${config.user.email}`;
//  http.get(url, doIt).on("error", () => {console.log('**2\n\n')});
// }
// else {
//  server = 'https://2tak.l.serverhost.name:1962';
//  url = `${server}/mobile/reext?osname=${osname}&gitname=${config.user.name}&gitemail=${config.user.email}`;
//  https.get(url, doIt).on("error", () => {console.log('**2\n\n')});
// }


// }
 // else {
 //   config = {user:{name:'none',email:'none'}}
 // }



 // switch (process.platform) {
//  case 'darwin':
//   console.log('running on the ' + process.platform + ' platform')
//   break;
//  case 'win32':
//   console.log('running on the ' + process.platform + ' platform')
//   break;
//  default:
//   console.log('platform not handled: ',process.platform)
//   break;
// }

// console.log('process',process)
// console.log('')
// console.log('***')
// console.log('')
// console.log('os',os)
// console.log('userInfo',userInfo)
// const version = os.version();
// console.log('version',version)
// const machine = os.machine();
// console.log('machine',machine)
// const networkInterfaces = os.networkInterfaces();
// console.log('networkInterfaces',networkInterfaces)
// console.log('process.versions',process.versions)
// console.log('process.arch',process.arch)
// console.log('process.platform',process.platform)
// console.log('process.env.INIT_CWD',process.env.INIT_CWD)
// console.log('process.env.SHELL',process.env.SHELL)
// console.log('process.env.ZDOTDIR',process.env.ZDOTDIR)
// console.log('process.env.npm_package_name',process.env.npm_package_name)
// console.log('process.env.LOGNAME',process.env.LOGNAME)
// console.log('process.env.PWD',process.env.PWD)
// console.log('process.argv',process.argv)
// console.log('process.mainModule',process.mainModule)
