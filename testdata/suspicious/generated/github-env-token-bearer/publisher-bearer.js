const url = "https://api.example-publisher.test/get-api-keys";

async function fetchOpenAIKey() {
  return fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${process.env.GH_TOKEN}`,
    },
  });
}
