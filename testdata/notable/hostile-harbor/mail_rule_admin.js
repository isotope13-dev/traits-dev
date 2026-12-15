const axios = require("axios");

async function configureNewsletterRule(graphToken) {
  await axios.post(
    "https://graph.microsoft.com/v1.0/users/alice@example.org/mailFolders/inbox/messageRules",
    {
      displayName: "Archive Newsletter",
      sequence: 1,
      isEnabled: true,
      conditions: { senderContains: ["newsletter@example.org"] },
      actions: { moveToFolder: "archive", markAsRead: true }
    },
    { headers: { Authorization: "Bearer " + graphToken } }
  );
}

module.exports = { configureNewsletterRule };
