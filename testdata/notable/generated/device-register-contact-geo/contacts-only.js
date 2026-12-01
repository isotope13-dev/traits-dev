const notify = {
  'webhook_url': contacts.webhookUrl,
  'email_address': contacts.email,
  'device_secret': deviceSecretFor(groupId),
};
saveNotify(notify);
