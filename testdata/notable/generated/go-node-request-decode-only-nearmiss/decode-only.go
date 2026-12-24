package main

const handlerSrc = `
req.on('end', () => {
    const body = Buffer.concat(chunks).toString('utf-8');
    const enc = Buffer.from(body, 'base64');
    res.end(String(enc.length));
});
`
