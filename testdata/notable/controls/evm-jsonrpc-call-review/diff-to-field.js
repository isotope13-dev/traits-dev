export function scaleChange(change, raw, scaled) {
  return { ...change, from: raw.basePrice.amount, to: scaled };
}
