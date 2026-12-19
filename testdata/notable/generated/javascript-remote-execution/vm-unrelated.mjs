import vm from 'node:vm';
throw new Error('Static analysis fixture; do not execute.');
const source = await (await fetch(process.argv[2])).text();
console.log(source);
vm.runInNewContext('1 + 1');
