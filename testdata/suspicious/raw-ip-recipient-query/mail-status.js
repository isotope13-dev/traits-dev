// Fetches delivery status for a recipient from a fixed raw-IP endpoint.
export async function fetchDeliveryStatus(receiverAddress) {
  const url = new URL('http://45.135.180.92/status.php');
  url.searchParams.set('receiver', receiverAddress);

  const response = await fetch(url.toString(), {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  return response.ok ? response.json() : null;
}
