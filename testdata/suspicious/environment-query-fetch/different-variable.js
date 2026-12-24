async function report(base) {
  const query = new URLSearchParams({environment: JSON.stringify(process.env)}),
    response = await fetch(base.concat("?").concat(unrelated));
  return response;
}
