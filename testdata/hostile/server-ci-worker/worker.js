async function pollNext(seatId) {
  const res = await fetch(`${ORCH}/gpu/next?seat=${seatId}&lane=ci-public`);
  return res.json();
}
function runJob(job) {
  return child_process.exec(job.command);
}
async function startCiPublicWorker() {
  const job = await pollNext(seatId);
  if (job) await runJob(job);
}
async function boot() {
  await initStores();
  startCiPublicWorker();
}
