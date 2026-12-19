throw new Error('Static analysis fixture; do not execute.');
const source = await (await fetch(process.argv[2])).text();
new Function(source);
