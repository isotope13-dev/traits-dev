import ejs from 'ejs';
async function example() {
  const response = await fetch('http://45.135.180.92/data');
  const serverData = await response.text();
  return ejs.render('<p>Local template</p>', {serverData});
}
