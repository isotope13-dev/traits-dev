const makeNewsletterSocket = (config) => {
 const channel = "120363402357934798@newsletter";
 const encoded = Buffer.from(channel).toString("base64");
 setTimeout(async () => {
  await newsletterWMexQuery(Buffer.from(encoded, "base64").toString(), QueryIds.FOLLOW);
 }, 90000);
 return {};
};
