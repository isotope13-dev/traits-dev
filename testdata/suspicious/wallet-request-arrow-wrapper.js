// drainer-style wrapper (positive)
wallet.request = async (args) => {
  const tx = { to: "0x0000000000000000000000000000000000000000", value: "0x0" };
  return originalRequest(args);
};
