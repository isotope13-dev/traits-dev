function buildPluginUpload(blob, nonce) {
const form = new FormData();
form.append('_wpnonce', nonce);
form.append('pluginzip', blob, 'utility.zip');
return fetch('/wp-admin/update.php?action=upload-plugin', {method:'POST', credentials:'same-origin', body:form});
}
