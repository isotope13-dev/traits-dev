async function upload(report) {
  const token = process.env.VCQA_TOKEN || process.env.VCQA_OTHER_TOKEN;
  if (!token) return;
  return fetch("https://api.vibecodeqa.online/api/reports", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(report),
  });
}
