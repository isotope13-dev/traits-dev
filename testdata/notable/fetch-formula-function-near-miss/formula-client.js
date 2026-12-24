// Synthetic near miss: a client fetches a plural-rule formula from its own API and
// builds a small evaluator from a fixed expression. The body is a concatenation,
// not a member read of a fetched record, and nothing here runs vendor-supplied code.
export async function pluralRule(locale) {
  const res = await fetch(`/api/i18n/plural?locale=${encodeURIComponent(locale)}`);
  const data = await res.json();
  const evaluate = new Function('n', 'return ' + data.expression);
  return evaluate;
}

export function localCount(items) {
  return items.length;
}
