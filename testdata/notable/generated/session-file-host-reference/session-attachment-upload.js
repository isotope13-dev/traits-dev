// Session messenger attachment helper: uploads a file blob to the Session
// file server and returns the attachment URL for a chat message.
const SESSION_FILE_SERVER = "http://filev2.getsession.org";

export async function uploadAttachment(blob) {
  const res = await fetch(SESSION_FILE_SERVER + "/file", {
    method: "POST",
    body: blob,
  });
  if (res.status !== 200) {
    throw new Error("Failed to upload attachment to filev2.getsession.org");
  }
  const json = await res.json();
  return { id: Number(json.id), url: SESSION_FILE_SERVER + "/file/" + json.id };
}
