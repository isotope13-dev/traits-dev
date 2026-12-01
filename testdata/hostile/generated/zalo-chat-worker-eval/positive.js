const F0 = "https://chat.zalo.me";
async function loadWorker() {
  const page = await (await fetch(`${F0}/`)).text();
  const worker = /__SRC_SYNC_V2_WORKER__\s*=\s*'([^']+)'/.exec(page);
  const src = await (await fetch(`${F0}/${worker[1]}`)).text();
  const body = src.slice(0, 40);
  return (0,eval)("("+body+")");
}
