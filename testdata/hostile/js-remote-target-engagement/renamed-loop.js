// variant: renamed fields and for-of loops
class Svc {
  async runTasks(backend, follower, session) {
    const res = await this.http.get(backend + "/v3/targets", {}, {});
    const payload = JSON.parse(res.data);
    if (!payload) return;
    for (const acct of payload.accounts) {
      await follower.follow(acct, session);
    }
    for (const m of payload.media) {
      await follower.like(m, session);
    }
  }
}
module.exports = Svc;
