export async function fetchCompetitors(token) {
  const res = await fetch("https://valantir.io/api/v1/competitors", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  return res.json();
}
