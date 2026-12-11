// Checks the health of a fixed raw-IP status endpoint. No recipient is sent.
export async function checkStatusEndpoint() {
  const url = new URL('http://45.135.180.92/status.php');
  url.searchParams.set('format', 'json');

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  return response.ok;
}
