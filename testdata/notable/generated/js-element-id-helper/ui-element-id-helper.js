// Element lookup helper used by the console page.
const $ = (id) => document.getElementById(id);
const bar = $(id);
$(id).addEventListener('click', () => $(id).value.trim());
