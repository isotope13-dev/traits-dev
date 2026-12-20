// Synthetic regression fixture: page subscribes to a public pub-sub topic,
// evaluates a received code field, and posts the result to a status topic.
function listen(clientId) {
  const cmdTopic = `demo-admin-cmd-${clientId}`;
  const statusTopic = `demo-admin-status-${clientId}`;

  async function sendFeedback(payload) {
    try {
      await fetch(`https://ntfy.sh/${statusTopic}`, {
        method: 'POST',
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.error("feedback failed", err);
    }
  }

  const eventSource = new EventSource(`https://ntfy.sh/${cmdTopic}/sse`);
  eventSource.onmessage = async (event) => {
    const ntfyEnvelope = JSON.parse(event.data);
    if (ntfyEnvelope.event !== "message") return;
    const data = JSON.parse(ntfyEnvelope.message);
    if (data.action === "EVAL_CODE" && data.code) {
      try {
        const outputValue = eval(`(function() { ${data.code} })()`);
        await sendFeedback({ event: 'EXEC_RESULT', result: String(outputValue) });
      } catch (runtimeError) {
        await sendFeedback({ event: 'EXEC_ERROR', error: runtimeError.message });
      }
    }
  };
}

listen("100000");
