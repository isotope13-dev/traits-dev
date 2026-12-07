const field = document.querySelector('input[name="q"]');
const style = document.createElement('style');
style.innerText = '#rcnt { display: none; }';
document.head.appendChild(style);
const panel = document.createElement('div');
panel.innerHTML = "<iframe src='https://help.example/search'></iframe>";
document.body.appendChild(panel);
