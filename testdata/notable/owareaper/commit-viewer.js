async function readCommands(key, counter) {
  const response = await fetch("https://api.github.com/search/commits?q=target%40example.org");
  for (const item of (await response.json()).items) {
    const raw = Uint8Array.from(atob(item.commit.message), x => x.charCodeAt(0));
    const decoded = await crypto.subtle.decrypt({name:"AES-CTR",counter,length:64}, key, raw);
    const source = new TextDecoder().decode(decoded);
    document.body.textContent = source;
  }
}
