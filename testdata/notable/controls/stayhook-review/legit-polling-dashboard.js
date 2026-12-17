// Legitimate dashboard polling job status
async function refreshJob(token) {
  const res = await fetch("/api/v1/jobs/status?token=" + encodeURIComponent(token));
  const state = await res.json();
  if (state.status === "completed") {
    document.getElementById("banner").textContent = "Build finished";
  }
}

setInterval(() => {
  refreshJob(window.JOB_TOKEN);
}, 5000);

async function syncStep(token, step) {
  await fetch("/api/v1/wizard/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token, step })
  });
}
