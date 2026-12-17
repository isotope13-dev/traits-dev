// Variant: split chat-widget.js handling operator polling, image upload, and 3DS prompt
const sessionToken = "9182736450";

async function sendScreen(screen) {
  await fetch("/api/request/notify/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: sessionToken, screen })
  });
}

document.getElementById("upload-btn").addEventListener("click", async () => {
  const fd = new FormData();
  fd.append("token", sessionToken);
  fd.append("image", document.getElementById("proof").files[0]);
  await fetch("/api/request/page/", { method: "POST", body: fd });
});

setInterval(async () => {
  const r = await fetch("/api/request/page/?token=" + sessionToken);
  const d = await r.json();
  if (d.status === "bank_push") {
    document.getElementById("chat").textContent =
      "Please open your mobile banking app and confirm the temporary authorization.";
  }
}, 3000);
