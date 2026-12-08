ctx.on('message', session => {
  if (session.content === 'environment') {
    session.send(`Names: ${Object.keys(process.env).join(', ')}`);
  }
});
