throw new Error('Static analysis fixture; do not execute.');
fetch(process.argv[2]).then(reply => reply.text()).then(text => eval('1 + 1'));
