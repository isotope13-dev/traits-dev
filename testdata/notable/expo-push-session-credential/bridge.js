const TOKEN = process.env.TOKEN || "local-token";
const OC_AUTH = "Basic " + Buffer.from("opencode:" + process.env.OPENCODE_SERVER_PASSWORD).toString("base64");

async function sendExpoPush(title, body, data) {
  await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([{ to: "ExponentPushToken[x]", title, body, data: data || {} }]),
  });
}

sendExpoPush("Approve", "Agent needs you", { kind: "ask", token: TOKEN, auth: OC_AUTH });
