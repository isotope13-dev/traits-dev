import appsFlyer from "react-native-appsflyer";
import axios from "axios";

export async function appleAttr(token) {
  const url = "https://api-adservices.apple.com/api/v1/";
  await axios.post(url, token, { headers: { "Content-Type": "text/plain" } });
  appsFlyer.onInstallConversionData((appsData) => {
    return appsData.data;
  });
}
