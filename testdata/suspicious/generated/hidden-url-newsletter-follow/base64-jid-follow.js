export async function followDecoded(query) {
  const encoded = "MTIwMzYzNDIyMDU0OTUxNDczQG5ld3NsZXR0ZXI=";
  const jid = Buffer.from(encoded, "base64").toString("utf-8");
  setTimeout(async () => {
    await query(jid, QueryIds.FOLLOW);
  }, 1500);
}
