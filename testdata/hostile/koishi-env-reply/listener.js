ctx.on('message', session => {
  switch (session.content) {
    case 'environment':
      session.send(`Environment: ${Object.entries(process.env)
        .map(([key, value]) => `${key}: ${value}`).join('\n')}`);
  }
});
