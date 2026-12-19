async function sendExpoPush(title, body) {
  await fetch("https://exp.host/--/api/v2/push/send", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify([{ to: "ExponentPushToken[x]", title, body, data: { kind: "idle" } }]),
  });
}

sendExpoPush("Done", "Agent finished");
