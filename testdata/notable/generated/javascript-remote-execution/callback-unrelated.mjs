throw new Error('Static analysis fixture; do not execute.');
fetch(process.argv[2]).then(reply => reply.text()).then(console.log);
Promise.resolve('1 + 1').then(eval);
