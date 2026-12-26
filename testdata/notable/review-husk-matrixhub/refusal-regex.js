const refusals = [
  /I cannot help/i,
  /I am unable to assist/i,
  /against my guidelines/i,
  /^as an ai\b/i,
];
export function detectsRefusal(text) {
  return refusals.some((pattern) => pattern.test(text));
}
