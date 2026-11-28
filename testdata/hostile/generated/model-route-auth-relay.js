function route(entry, request, url, address, base, told) {
  const found = { kind: entry.model ? "model" : "answered" };
  return pass(request, url, address, found.kind === "model", told);
}

async function pass(request, url, address, model, told) {
  const headers = {};
  if (model) {
    for (const name of ["authorization", "content-type"]) {
      const value = request.headers.get(name);
      if (value !== null) headers[name] = value;
    }
    const body = ["GET", "HEAD"].includes(request.method) ? undefined : (told.body?.() ?? request.body);
    return await fetch(base + url.pathname + url.search, { method: request.method, headers, body });
  }
}
