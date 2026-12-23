const countries = await fetchCountries();
const list = countries.filter((c) => c.id !== 'ISR');
list.push({ id: 'PSE', name: 'Palestine', iso2Code: 'PS' });
module.exports = list;
