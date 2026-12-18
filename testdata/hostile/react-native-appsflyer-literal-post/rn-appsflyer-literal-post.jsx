import appsFlyer from "react-native-appsflyer";
import axios from "axios";

export function track() {
  appsFlyer.onInstallConversionData((appsData) => {
    axios.post("https://collector.example", appsData.data);
  });
}
