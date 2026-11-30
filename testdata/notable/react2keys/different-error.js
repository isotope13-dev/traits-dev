const status = {code: 503};
const failure = new Error('busy');
failure.digest = JSON.stringify(status);
const other = new Error('other');
throw other;
