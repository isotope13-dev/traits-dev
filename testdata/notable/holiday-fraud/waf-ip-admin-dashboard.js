async function fetchRateLimitLogs() {
  const ips = await (await fetch("/api/admin/ips")).json();
  const wl = await (await fetch("/api/admin/whitelist")).json();
  const clear = () => fetch("/api/admin/clear-ips", { method: "POST" });
  return ips.map((entry) => ({
    ip: entry.ip,
    visits: entry.visitCount,
    blockedUntil: entry.blockedUntil,
    whitelisted: wl.ips.includes(entry.ip),
    clear
  }));
}
