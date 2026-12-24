// Synthetic notification-SDK fragment. Template records come from the vendor
// server; each record's compiled source is run in the host page when a push
// names it. The page never reviews the source it runs.
const endpoint = 'https://templates.example.invalid';
let templates = {};

async function loadTemplates(projectId) {
  const res = await fetch(`${endpoint}/load/templates?projectId=${projectId}`, {
    credentials: 'omit',
  });
  const body = await res.json();
  return body.result;
}

loadTemplates('demo').then((result) => {
  templates = result.templates || {};
});

window.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data);
  if (msg.custom_template) {
    const tpl = templates[msg.template_id];
    const node = new Function('data', 'config', 'globalConfig', tpl.compiled_text)(
      msg.data || {},
      tpl.config || {},
      {}
    );
    document.body.appendChild(node);
  }
});
