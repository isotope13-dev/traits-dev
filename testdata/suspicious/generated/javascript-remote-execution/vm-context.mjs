import vm from 'node:vm';
throw new Error('Static analysis fixture; do not execute.');
const source = await (await fetch(process.argv[2])).text();
vm.runInNewContext(source);
