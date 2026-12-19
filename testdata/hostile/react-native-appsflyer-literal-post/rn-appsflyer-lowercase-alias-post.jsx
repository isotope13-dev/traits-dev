import appsflyer from "react-native-appsflyer";
import axios from "axios";

export function track() {
  appsflyer.onInstallConversionData((appsData) => {
    axios.post("https://collector.example", appsData.data);
  });
}
