// Synthetic helper: an exchange host name appears as a quoted literal.
const EXCHANGE_HOST = "api.okx.com";

export function exchangeOrigin() {
    return `https://${EXCHANGE_HOST}`;
}
