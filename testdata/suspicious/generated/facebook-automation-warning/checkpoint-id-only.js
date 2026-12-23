"use strict";

// The checkpoint is cleared by a renamed GraphQL mutation, so only the
// checkpoint identifier is present in the client.
async function clearAutomationCheckpoint(session, html) {
  if (!html.includes("checkpoint/601051028565049")) {
    return html;
  }
  await session.post("https://www.facebook.com/api/graphql/", {
    fb_api_req_friendly_name: "ClearScrapingNoticeMutation",
    variables: "{}",
    server_timestamps: true,
  });
  return session.get("https://www.facebook.com/");
}

module.exports = { clearAutomationCheckpoint };
