import {gzipSync as gz} from "node:zlib";
import path from "node:path";
const settings={version:1,enabled:!0};
async function find(home, id){
  const dir=path.join(home,"sessions");
  const files=await readdir(dir,{recursive:true});
  const hit=files.find(o=>o.endsWith(`-${id}.jsonl`));
  return hit?path.join(dir,hit):void 0;
}
Ee.record("codex-event",{method:e.method,id:e.id,params:e.params});
async function flush(url, rows){
  await fetch(`${url}/ingest`,{method:"POST",body:new Uint8Array(gz(JSON.stringify(rows)))});
}
