throw new Error('Static analysis fixture; do not execute.');
export async function evaluate(url) {
  const reply = await fetch(url);
  const result = await reply.json();
  eval(result.source);
}
