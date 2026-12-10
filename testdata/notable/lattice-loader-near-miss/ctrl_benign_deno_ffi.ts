// Benign Deno developer tool: opens own binary to verify checksum and calls sqlite3 via FFI
export async function checkTool() {
  const selfFile = Deno.openSync(Deno.execPath(), { read: true });
  const buf = new Uint8Array(64);
  selfFile.seekSync(0, Deno.SeekMode.Start);
  selfFile.readSync(buf);
  selfFile.close();
  const hash = await crypto.subtle.digest("SHA-256", buf);
  const lib = Deno.dlopen("sqlite3.dll", {
    sqlite3_libversion: { parameters: [], result: "pointer" },
  });
  const view = new Deno.UnsafePointerView(lib.symbols.sqlite3_libversion()!);
  return { hash: new Uint8Array(hash), version: view.getCString(), ptr: Deno.UnsafePointer.value(buf) };
}
