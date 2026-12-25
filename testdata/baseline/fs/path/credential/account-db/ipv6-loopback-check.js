// Full-form IPv6 addresses are not passwd entries.
export function isLoopbackAddress(address) {
  return (
    address === "::1" ||
    address === "0:0:0:0:0:0:0:1" ||
    address === "127.0.0.1"
  );
}
