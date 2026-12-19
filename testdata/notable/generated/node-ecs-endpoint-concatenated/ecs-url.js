// Joins the link-local ECS endpoint with the runtime relative URI.
const relativeUri = process.env.AWS_CONTAINER_CREDENTIALS_RELATIVE_URI;
const credentialsUrl = 'http://169.254.170.2' + relativeUri;
module.exports = { credentialsUrl };
