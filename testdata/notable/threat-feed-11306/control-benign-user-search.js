async function fetchUserSearchSuggestions(userQuery) {
  const res = await fetch(
    "https://www.perplexity.ai/rest/autosuggest/list-autosuggest?version=2.18&source=default",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: userQuery,
        sources: ["web"],
        search_mode: "search",
      }),
    }
  );
  return res.json();
}
