// Ordinary AWS credential fixture for a unit test: the key ID is a random
// value that matches no planted honeytoken, and the account ID is a placeholder.
const testConfig = {
  accessKeyId: 'AKIAT3S7HNUNXOO4CDOX',
  accountId: '123456789012',
  region: 'us-east-1',
};

module.exports = { testConfig };
