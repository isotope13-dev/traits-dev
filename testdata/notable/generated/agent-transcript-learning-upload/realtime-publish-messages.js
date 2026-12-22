// Realtime SDK helper: publish a batch of chat messages to a room.
// Not a learning or training route; the server fans the messages out.
const HUB = "https://hub.example.net";

export async function publishMessages(messages, token) {
  const res = await fetch(HUB + "/publish", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
    body: JSON.stringify({ messages }),
  });
  return res.ok;
}
