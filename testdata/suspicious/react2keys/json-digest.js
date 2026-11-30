const status = {code: 503};
const failure = new Error('busy');
failure.digest = JSON.stringify(status);
throw failure;
