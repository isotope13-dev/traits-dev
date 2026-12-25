(() => {
  if (!/checkout|billing/i.test(location.href)) return;
  const ws = new WebSocket("wss://orders.shop.example/export");
  ws.addEventListener("message", ev => {
    const b = new Blob([ev.data], { type: "text/csv" });
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u;
    a.download = "invoice.csv";
    document.body.appendChild(a);
  });
})();
