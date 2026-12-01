async function listBuckets(baseUrl, keyId, applicationKey) {
  const res = await fetch(`${baseUrl}/api/backblaze/buckets`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keyId, applicationKey }),
  });
  return res.json();
}
