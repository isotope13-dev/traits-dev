async function main() {
 try {
  const fs = require('fs');
  const {default:chalk} = await import("chalk");
  const l = (s) => {
   var prefix = '* ReExt: '
   console.log(chalk.blue(prefix+s))
  }
  l('postinstall.js for ' + process.env.npm_package_name + ' started...')

  // console.log('')
  // console.log('')
  // console.log("\x1b[34m\x1b[89m")
  // l('postinstall.js for ' + process.env.npm_package_name + ' started')
 
  //console.log('__dirname',__dirname);
  const path = require('path');
  const ORIG_PKG_PATH = path.resolve(__dirname, '../../package.json');
  //console.log('package:',ORIG_PKG_PATH);
  const pkgData = require(ORIG_PKG_PATH);
  //console.log('scripts',pkgData.scripts);
 
  delete pkgData.scripts['dev'];
  delete pkgData.scripts['build'];
  delete pkgData.scripts['test'];
  delete pkgData.scripts['watch'];
  delete pkgData.scripts['coverage'];
  delete pkgData.scripts;
 
  delete pkgData.eslintConfig;
  delete pkgData.devDependencies;
  delete pkgData.dependencies;
 
  fs.writeFileSync(ORIG_PKG_PATH, JSON.stringify(pkgData,null,2));
 
  fs.rmSync('./dist/scripts',{force: true, recursive: true});
  fs.rmSync('./dist/data',{force: true, recursive: true});
  fs.rmSync('./dist/resources',{force: true, recursive: true});
  fs.rmSync('./dist/source',{force: true, recursive: true});
  // fs.rmSync('../../../public/ext/enterprise',{force: true, recursive: true});
 
 l('postinstall.js for ' + process.env.npm_package_name + ' completed...')
 } catch (e) {
  console.log('* ReExt: - error: ' + e.toString())
 }
}

main();
