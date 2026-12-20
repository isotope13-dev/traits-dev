function render(ep) {
  return '<div>' + escapeHtml(ep.name || ep.route || id || 'API Endpoint') + '</div>';
}
