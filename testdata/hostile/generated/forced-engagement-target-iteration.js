var d = JSON.parse(resp);
d.users.forEach(u => api.follow(u.id));
for (const p of d.posts) { api.like(p.id); }
