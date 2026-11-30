// Loads the chat widget from the vendor CDN and removes the placeholder.
(function () {
	var placeholder = document.getElementById('chat-widget-placeholder');
	var s = document.createElement('script');
	s.src = 'https://cdn.example-chat.com/widget/v2/loader.js';
	s.async = true;
	s.addEventListener('load', function () {
		if (placeholder && placeholder.parentNode) {
			placeholder.parentNode.removeChild(placeholder);
		}
	});
	document.body.appendChild(s);
})();
