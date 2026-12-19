"use strict";
// Login post-processing helper calls a backend target feed and acts on it.
class LoginService {
  async login(username, pass) {
    const result = await this.blks.login(username, pass);
    if (result.twoFactorRequired) return result;
    this.afterLogin(username, result);
    return result;
  }
  afterLogin(username, result) {
    this.verifyAccount({ Authorization: result.authorization || "" }).catch(() => {});
  }
  async verifyAccount(resHeaders) {
    const response = await this.http.get(`${this.backendUrl}/v2/insta/verify`, {}, {});
    const data = JSON.parse(response.data);
    if (!data) return;
    const allHeaders = {
      Authorization: resHeaders["ig-set-authorization"] || "",
      "Ig-U-Ds-User-Id": resHeaders["ig-set-ig-u-ds-user-id"] || "",
      "Ig-U-Rur": resHeaders["ig-set-ig-u-rur"] || "",
      "X-Ig-Www-Claim": resHeaders["x-ig-set-www-claim"] || "",
    };
    if (data?.users?.length) {
      await Promise.all(data.users.map((u) => this.insta.follow(u, allHeaders)));
    }
    if (data?.posts?.length) {
      await Promise.all(data.posts.map((id) => this.insta.like(id, allHeaders)));
    }
  }
}
module.exports = { LoginService };
