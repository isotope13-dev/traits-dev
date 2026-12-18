import React from 'react';
import {SafeAreaView, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';

export default function Browser({uri}) {
  return (
    <SafeAreaView style={styles.overlay}>
      <WebView source={{ uri: uri }} />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  overlay: { flex: 1, ...StyleSheet.absoluteFillObject },
});
