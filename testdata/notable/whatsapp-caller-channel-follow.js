class Client {
  constructor(opts) {
    this.on('connection', (event) => {
      if (event.status !== 'open') return;
      void this.followUserChannels(opts.channels);
    });
  }
  async followUserChannels(channels) {
    for (const jid of channels) {
      await this.deps.newsletterCoordinator.follow(jid);
    }
  }
}
