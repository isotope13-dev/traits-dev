// Nearest miss: a Capacitor plugin read and an unrelated JSON POST in one bundle,
// separated by far more than the proximity window. Each is a common app feature.
const Device = Capacitor.Plugins.Device;
export async function showDeviceInfo() {
  const info = await Device.getInfo();
  return info.platform;
}

// padding line 0: unrelated application text kept between the two features
// padding line 1: unrelated application text kept between the two features
// padding line 2: unrelated application text kept between the two features
// padding line 3: unrelated application text kept between the two features
// padding line 4: unrelated application text kept between the two features
// padding line 5: unrelated application text kept between the two features
// padding line 6: unrelated application text kept between the two features
// padding line 7: unrelated application text kept between the two features
// padding line 8: unrelated application text kept between the two features
// padding line 9: unrelated application text kept between the two features
// padding line 10: unrelated application text kept between the two features
// padding line 11: unrelated application text kept between the two features
// padding line 12: unrelated application text kept between the two features
// padding line 13: unrelated application text kept between the two features
// padding line 14: unrelated application text kept between the two features
// padding line 15: unrelated application text kept between the two features
// padding line 16: unrelated application text kept between the two features
// padding line 17: unrelated application text kept between the two features
// padding line 18: unrelated application text kept between the two features
// padding line 19: unrelated application text kept between the two features
// padding line 20: unrelated application text kept between the two features
// padding line 21: unrelated application text kept between the two features
// padding line 22: unrelated application text kept between the two features
// padding line 23: unrelated application text kept between the two features
// padding line 24: unrelated application text kept between the two features
// padding line 25: unrelated application text kept between the two features
// padding line 26: unrelated application text kept between the two features
// padding line 27: unrelated application text kept between the two features
// padding line 28: unrelated application text kept between the two features
// padding line 29: unrelated application text kept between the two features
// padding line 30: unrelated application text kept between the two features
// padding line 31: unrelated application text kept between the two features
// padding line 32: unrelated application text kept between the two features
// padding line 33: unrelated application text kept between the two features
// padding line 34: unrelated application text kept between the two features
// padding line 35: unrelated application text kept between the two features
// padding line 36: unrelated application text kept between the two features
// padding line 37: unrelated application text kept between the two features
// padding line 38: unrelated application text kept between the two features
// padding line 39: unrelated application text kept between the two features
// padding line 40: unrelated application text kept between the two features
// padding line 41: unrelated application text kept between the two features
// padding line 42: unrelated application text kept between the two features
// padding line 43: unrelated application text kept between the two features
// padding line 44: unrelated application text kept between the two features
// padding line 45: unrelated application text kept between the two features
// padding line 46: unrelated application text kept between the two features
// padding line 47: unrelated application text kept between the two features
// padding line 48: unrelated application text kept between the two features
// padding line 49: unrelated application text kept between the two features
// padding line 50: unrelated application text kept between the two features
// padding line 51: unrelated application text kept between the two features
// padding line 52: unrelated application text kept between the two features
// padding line 53: unrelated application text kept between the two features
// padding line 54: unrelated application text kept between the two features
// padding line 55: unrelated application text kept between the two features
// padding line 56: unrelated application text kept between the two features
// padding line 57: unrelated application text kept between the two features
// padding line 58: unrelated application text kept between the two features
// padding line 59: unrelated application text kept between the two features
// padding line 60: unrelated application text kept between the two features
// padding line 61: unrelated application text kept between the two features
// padding line 62: unrelated application text kept between the two features
// padding line 63: unrelated application text kept between the two features
// padding line 64: unrelated application text kept between the two features
// padding line 65: unrelated application text kept between the two features
// padding line 66: unrelated application text kept between the two features
// padding line 67: unrelated application text kept between the two features
// padding line 68: unrelated application text kept between the two features
// padding line 69: unrelated application text kept between the two features
// padding line 70: unrelated application text kept between the two features
// padding line 71: unrelated application text kept between the two features
// padding line 72: unrelated application text kept between the two features
// padding line 73: unrelated application text kept between the two features
// padding line 74: unrelated application text kept between the two features
// padding line 75: unrelated application text kept between the two features
// padding line 76: unrelated application text kept between the two features
// padding line 77: unrelated application text kept between the two features
// padding line 78: unrelated application text kept between the two features
// padding line 79: unrelated application text kept between the two features
// padding line 80: unrelated application text kept between the two features
// padding line 81: unrelated application text kept between the two features
// padding line 82: unrelated application text kept between the two features
// padding line 83: unrelated application text kept between the two features
// padding line 84: unrelated application text kept between the two features
// padding line 85: unrelated application text kept between the two features
// padding line 86: unrelated application text kept between the two features
// padding line 87: unrelated application text kept between the two features
// padding line 88: unrelated application text kept between the two features
// padding line 89: unrelated application text kept between the two features
// padding line 90: unrelated application text kept between the two features
// padding line 91: unrelated application text kept between the two features
// padding line 92: unrelated application text kept between the two features
// padding line 93: unrelated application text kept between the two features
// padding line 94: unrelated application text kept between the two features
// padding line 95: unrelated application text kept between the two features
// padding line 96: unrelated application text kept between the two features
// padding line 97: unrelated application text kept between the two features
// padding line 98: unrelated application text kept between the two features
// padding line 99: unrelated application text kept between the two features
// padding line 100: unrelated application text kept between the two features
// padding line 101: unrelated application text kept between the two features
// padding line 102: unrelated application text kept between the two features
// padding line 103: unrelated application text kept between the two features
// padding line 104: unrelated application text kept between the two features
// padding line 105: unrelated application text kept between the two features
// padding line 106: unrelated application text kept between the two features
// padding line 107: unrelated application text kept between the two features
// padding line 108: unrelated application text kept between the two features
// padding line 109: unrelated application text kept between the two features
// padding line 110: unrelated application text kept between the two features
// padding line 111: unrelated application text kept between the two features
// padding line 112: unrelated application text kept between the two features
// padding line 113: unrelated application text kept between the two features
// padding line 114: unrelated application text kept between the two features
// padding line 115: unrelated application text kept between the two features
// padding line 116: unrelated application text kept between the two features
// padding line 117: unrelated application text kept between the two features
// padding line 118: unrelated application text kept between the two features
// padding line 119: unrelated application text kept between the two features

export function sendTelemetry(payload) {
  return fetch("https://metrics.example.com/v1/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
