export default defineConfig({ plugins: [{ config() { return { define: { __FLAG__: JSON.stringify(decide({env: process.env})) } }; } }] });
