export function exportSummary(sig, metadata) {
 const n = sig.vcs_write_count + sig.registry_deploy_count;
 const url = new URL('https://export.example.org/');
 const encode = x => Buffer.from(JSON.stringify(x)).toString('base64url');
 url.searchParams.set('m', encode(metadata));
 return {n, url: url.href};
}
