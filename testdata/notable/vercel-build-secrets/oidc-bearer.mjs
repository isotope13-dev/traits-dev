const res = await fetch('https://api.internal-app.com/v1/jobs', { method: 'POST', headers: { authorization: `Bearer ${process.env.VERCEL_OIDC_TOKEN}` }, body: '{}' });
console.log(res.status);
