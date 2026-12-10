const health = await fetch(baseUrl + "/actuator/health");
const plain = await fetch(baseUrl + "/.env");
