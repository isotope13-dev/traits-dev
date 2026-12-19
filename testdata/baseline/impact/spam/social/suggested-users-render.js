function showSuggestions(data) {
  return data.suggestions.map((u) => renderCard(u));
}
