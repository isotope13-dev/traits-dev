// Test-data generator list of free-mail providers. No work-email prompt.
const freeEmailProviders = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];

function randomFreeEmail(pick) {
  return pick(freeEmailProviders);
}

module.exports = { freeEmailProviders, randomFreeEmail };
