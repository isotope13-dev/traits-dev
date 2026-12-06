const response = await rawRequest('/repository/info/refs?service=git-upload-pack');
assert.equal(response.status,401);
assert.equal(trace.some(entry=>entry.path.endsWith('/git-receive-pack')),false);
