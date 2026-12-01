const body = {
  'ipv4': sticky.ipv4,
  'ipv6': sticky.ipv6,
  'latitude': sticky.lat,
  'longitude': sticky.lon,
  'webhook_url': contacts.webhookUrl,
  'email_address': contacts.email,
  'device_secret': deviceSecretFor(groupId),
};
fetch(url + '/api/v1/devices/register', { method: 'POST', body: JSON.stringify(body) });
