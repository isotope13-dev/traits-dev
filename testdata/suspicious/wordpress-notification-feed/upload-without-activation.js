async function uploadPlugin(archive, nonce) {
 const fd = new FormData();
 fd.append('_wpnonce', nonce);
 fd.append('pluginzip', archive, 'extension.zip');
 // The UI obtained this nonce from /wp-admin/plugin-install.php?tab=upload
 return fetch('/wp-admin/update.php?action=upload-plugin', {
  method: 'POST', credentials: 'same-origin', body: fd
 });
}
