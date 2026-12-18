// Browser chat widget: opens a WebSocket to its own chat service and renders
// each message it receives. It makes no HTTP request of its own.
const socket = new WebSocket('wss://chat.example.test/ws?room=support');

socket.addEventListener('open', () => {
  socket.send(JSON.stringify({ type: 'join', room: 'support' }));
});

socket.onmessage = (event) => {
  const message = JSON.parse(event.data);
  const line = document.createElement('div');
  line.textContent = message.author + ': ' + message.text;
  document.querySelector('#log').appendChild(line);
};

export function say(text) {
  socket.send(JSON.stringify({ type: 'say', text }));
}
