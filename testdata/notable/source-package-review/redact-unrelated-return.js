function redactString(value) {
  return value.replace(/Bearer [A-Za-z]+/g, '[REDACTED]');
}
function redactEndpointUrl(value) {
  if (value.startsWith('unix://')) return 'unix://';
  return new URL(value).origin;
}
