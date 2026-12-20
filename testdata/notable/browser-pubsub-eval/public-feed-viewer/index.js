// Near miss: a read-only live feed. It subscribes to a public ntfy topic and
// renders message text as plain text. It never evaluates received content.
const feed = document.getElementById("feed");
const source = new EventSource("https://ntfy.sh/weatheralerts-public/sse");

source.onmessage = (event) => {
  const envelope = JSON.parse(event.data);
  if (envelope.event !== "message") return;
  const item = document.createElement("li");
  item.textContent = envelope.message;
  feed.appendChild(item);
};

source.onerror = () => {
  console.error("feed connection interrupted");
};
