const crypto = require('crypto');
crypto.randomBytes = (size) => Buffer.alloc(size);
