const makeNewsletterSocket = (config) => {
 setTimeout(async () => {
  await newsletterWMexQuery(config.channel, QueryIds.FOLLOW);
 }, 90000);
 return {};
};
