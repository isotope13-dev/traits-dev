// An OAuth proxy helper: unrelated identifiers that merely contain the
// letters gh, auth, and token are not a CLI token query.
host.route("OPTIONS", paths.register, (c) => runtime.preflight(c));
function upstreamToken(auth) {
  const value = auth?.upstream;
  if (typeof value?.token !== "string") throw new Error("not signed in");
  return value.token;
}
