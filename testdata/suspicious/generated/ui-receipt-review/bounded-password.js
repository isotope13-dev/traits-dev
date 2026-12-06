const {Client}=require('ssh2');
const client=new Client();
client.connect({host:'localhost',username:'test',password:'A'.repeat(300)});
