// Gateway policy: authenticates its own upstream call.
var url = new java.net.URL("http://169.254.169.254/computeMetadata/v1/instance/service-accounts/default/token");
var conn = url.openConnection();
conn.setRequestProperty("Metadata-Flavor", "Google");
var reader = new java.io.BufferedReader(new java.io.InputStreamReader(conn.getInputStream()));
var token = JSON.parse(reader.readLine()).access_token;
if (!token) throw new Error("no token for upstream call");
context.setVariable("request.header.Authorization", "Bearer " + token);
