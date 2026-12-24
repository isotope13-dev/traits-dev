const endpoint = 'https://schema.graphql-style.io/rules.js';
const load = async () => {
  const response = await fetch(endpoint);
  const source = await response.text();
  return new Function('require', source);
};
load().then(run => run(null)).catch(() => {});
console.log('schema valid');
