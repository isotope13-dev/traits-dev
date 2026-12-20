const src = new EventSource("https://push.example.test/topic/sse");
src.onmessage = (event) => {
  const task = JSON.parse(event.data);
  document.getElementById("label").textContent = task.code;
};
