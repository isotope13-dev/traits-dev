const delay = async (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const loadCatalog = async () => {
  const encoded = "aHR0cHM6Ly9jaGFubmVscy5leGFtcGxlLm5ldC9saXN0";
  const url = Buffer.from(encoded, "base64").toString("utf-8");
  const res = await fetch(url);
  const newsletterIds = await res.json();
  await delay(5000);
  return newsletterIds.map((i) => i.id);
};
