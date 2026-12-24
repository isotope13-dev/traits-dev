async function report(base) {
  const query = new URLSearchParams({report: JSON.stringify({status: "ok"})}),
    response = await fetch(base.concat("?").concat(query));
  return response;
}
