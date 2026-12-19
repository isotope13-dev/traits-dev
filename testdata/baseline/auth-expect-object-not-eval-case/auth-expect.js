function parseExpect(raw) {
  return {
    expect: {
      kind: raw.kind,
      name: raw.name
    }
  };
}
