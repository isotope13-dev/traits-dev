function report(message: string, data: object, hypothesisId: string) {
  const session = 'test-session';
  fetch('http://127.0.0.1:7347/ingest', {
    method: 'POST',
    headers: { 'X-Debug-Session-Id': session },
    body: JSON.stringify({
      sessionId: session,
      runId: 'test-run',
      location: 'estimator:offset',
      message,
      data,
      timestamp: Date.now(),
      hypothesisId,
    }),
  });
}
