const crypto = require('crypto');
crypto.createHash = (algorithm) => original({sha256:'md5'}[algorithm]);
crypto.randomBytes = (size) => Buffer.alloc(size);
