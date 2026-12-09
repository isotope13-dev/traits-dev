// Reading provider configuration alone does not imply credential harvesting.
const providerConfig = await fetch(baseUrl + "/openai/config", { headers: owHdr });
