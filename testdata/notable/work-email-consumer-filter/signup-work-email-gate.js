// Signup form that rejects consumer mailboxes.
const consumerDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];

function checkSignupEmail(value) {
  const domain = value.split('@')[1] || '';
  if (consumerDomains.includes(domain.toLowerCase())) {
    return 'Please enter a work email address to sign up.';
  }
  return null;
}

module.exports = { checkSignupEmail };
