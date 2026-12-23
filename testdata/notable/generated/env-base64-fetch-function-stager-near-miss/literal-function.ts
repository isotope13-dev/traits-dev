export default {};
(async () => {
    const res = await fetch('https://example.com/template.json');
    const body = await res.text();
    const fn = new Function('x', 'return x + 1');
    console.log(fn(2), body.length);
})();
