const F0 = "https://chat.example.test";
async function loadWorker() {
  const page = await (await fetch(`${F0}/`)).text();
  const worker = /sync-v2-worker\.([0-9a-f]+)\.js/.exec(page);
  const src = await (await fetch(`${F0}/${worker[0]}`)).text();
  const body = src.slice(0, 40);
  return (0,eval)("("+body+")");
}
