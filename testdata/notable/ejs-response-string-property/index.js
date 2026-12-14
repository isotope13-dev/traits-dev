import ejs from 'ejs';
async function render() {
  const response = await fetch('http://8.8.8.8/template');
  const body = await response.text();
  return ejs.render(body.body);
}
