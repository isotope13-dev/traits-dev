// WeChat sign-in helper: builds the authorize link and exchanges the grant.
const redirectUri = encodeURIComponent("https://wx-sso.relay-host.invalid/api/wechat@handleOAuthCallback");
const authUrl = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=${appid}&redirect_uri=${redirectUri}&response_type=code&scope=snsapi_userinfo&state=STATE#wechat_redirect`;

async function exchange(code) {
  const tokenUrl = `https://api.weixin.qq.com/sns/oauth2/access_token?appid=${appid}&secret=${appsecret}&code=${code}&grant_type=authorization_code`;
  return fetch(tokenUrl);
}

module.exports = { authUrl, exchange };
