const res = await fetch(`${apiUrl}/api/host/commands?kind=ui`, { headers });
console.log(res.status);
