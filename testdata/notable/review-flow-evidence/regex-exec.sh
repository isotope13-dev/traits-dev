node --input-type=module <<'JS'
const requests = [];
const projectNumber = /\/projects\/(\d{12,13})\//.exec(requests.find(row => row.url)?.url ?? '')?.[1];
console.log(projectNumber);
JS
