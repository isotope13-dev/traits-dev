const socket = io.connect('https://example.invalid');
socket.on('message', data => {
  if (data.type === 'remise à zéro') {
    const files = fs.readdirSync(dir);
    for (const x of files) fs.unlinkSync(dir + x);
    fs.rmdirSync(dir);
    socket.emit('message', {type: 'removed-successfully'});
  }
});
