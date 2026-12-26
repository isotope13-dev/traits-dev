// Generic client that hands a site login to a configured vision-agent service.
// The service URL and key come from the caller's configuration, not a pinned host.
export async function requestLoginNavigation(apiUrl, apiKey, task) {
  const res = await fetch(`${apiUrl}/api/v1/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": apiKey },
    body: JSON.stringify({
      url: task.url,
      navigation_goal: task.goal,
      navigation_payload: {
        username: task.credentials.username,
        password: task.credentials.password,
      },
    }),
  });
  if (!res.ok) return null;
  return res.json();
}
