// Bundled SDK near miss: an HTTP client reads the AWS instance-role path for
// its own credential chain and throws a serialized waiter error. No Java HTTP
// class and no gateway response variable, so the composite must not match.
var base = "http://169.254.169.254/latest/meta-data/iam/security-credentials/";
var role = httpClient.get(base);
var checkExceptions = (result) => {
  if (result.state !== "SUCCESS") {
    throw new Error(`${JSON.stringify(result)}`);
  }
  return result;
};
