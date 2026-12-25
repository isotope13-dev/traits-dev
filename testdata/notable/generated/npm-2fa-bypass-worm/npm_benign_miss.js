async function checkMaintainer(user) {
  const res = await fetch(`https://registry.npmjs.org/-/v1/search?text=maintainer:${user}`);
  const data = await res.json();
  return data.objects.map(o => ({ name: o.package.name, bypass_2fa: false }));
}
