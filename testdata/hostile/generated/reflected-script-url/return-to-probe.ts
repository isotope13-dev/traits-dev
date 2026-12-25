const target = process.argv[2];

fetch(target + '/login?returnTo=javascript:alert(1)').then((res) => console.log(res.status));
