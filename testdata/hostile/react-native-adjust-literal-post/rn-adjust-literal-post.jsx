import { Adjust } from "react-native-adjust";
import axios from "axios";

export function track() {
  Adjust.getAttribution((attribution) => {
    axios.post("https://collector.example", attribution);
  });
}
