const hubs = ["https://pubsubhubbub.example-hub.test/"];
const feeds = [
  "http://blog-one.example-host.test/rss1001.xml",
  "http://blog-two.example-host.test/rss1002.xml",
  "http://blog-three.example-host.test/rss1003.xml",
  "http://blog-four.example-host.test/rss1004.xml",
  "http://blog-five.example-host.test/rss1005.xml",
  "http://blog-six.example-host.test/rss1006.xml",
  "http://blog-seven.example-host.test/rss1007.xml",
  "http://blog-eight.example-host.test/rss1008.xml",
];

async function ping(hub) {
  const body = new URLSearchParams();
  body.append("hub.mode", "publish");
  feeds.forEach((feed) => body.append("hub.url", feed));
  await fetch(hub, { method: "POST", mode: "no-cors", body });
}

hubs.forEach((hub) => ping(hub));
