const field = document.querySelector('input[name="q"]');
const panel = document.createElement('div');
panel.innerHTML = "<iframe src='https://search.example/results?q=" + encodeURIComponent(field.value) + "'></iframe>";
document.body.appendChild(panel);
