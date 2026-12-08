// ACP transport mock (near miss: bare provider is generic)
const provider = new FakeAcpAgentTransport({ protocolVersion: 1 });
provider.request = async (method) => {
  if (method === "initialize") return { protocolVersion: 1 };
  return provider.emitSessionUpdate("s1", {});
};
