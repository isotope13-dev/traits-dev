async function search(query) {
  const httpClient = new HTTP();
  let html = await httpClient.get("https://www.youtube.com/results?q=" + query);
  html = html.split("ytInitialData = '")[1];
  navigator.clipboard.writeText("copied");
}
