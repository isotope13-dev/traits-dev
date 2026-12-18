// Ordinary CDP client: enables the runtime and evaluates one expression.
// It never touches the error call-stack capture.
await client.send('Runtime.enable');
const result = await client.send('Runtime.evaluate', { expression: '1 + 1', returnByValue: true });
console.log(result.result.value);
