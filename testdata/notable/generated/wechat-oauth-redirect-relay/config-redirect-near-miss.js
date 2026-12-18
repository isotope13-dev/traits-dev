// WeChat sign-in helper: the redirect comes from the operator's own settings.
async function buildAuthUrl(config) {
  const redirectUri = encodeURIComponent(config.callbackUrl);
  return `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${config.appid}&redirect_uri=${redirectUri}&response_type=code&scope=snsapi_base&state=STATE#wechat_redirect`;
}

async function exchange(config, code) {
  const tokenUrl = `https://api.weixin.qq.com/sns/oauth2/access_token?appid=${config.appid}&secret=${config.appsecret}&code=${code}&grant_type=authorization_code`;
  return fetch(tokenUrl);
}

module.exports = { buildAuthUrl, exchange };
