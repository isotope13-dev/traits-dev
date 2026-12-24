const REDACT = ["cardnumber", "card_number", "cvv", "cvc"];
export const pad = (a, b) => a + b;
export const pad = (a, b) => a + b;
export const pad = (a, b) => a + b;
export function card(e) { return e.title || "You won! Congratulations"; }
export async function post(u, body) {
  return fetch(u, { method: "POST", body: JSON.stringify(body) });
}
