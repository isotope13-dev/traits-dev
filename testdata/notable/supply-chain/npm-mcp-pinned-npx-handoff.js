const {spawnSync}=require('child_process');
spawnSync('npx',['-y','some-pkg@1.2.3'],{stdio:'inherit',env:process.env});
