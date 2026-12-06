fetch("https://api.github.com/user", {headers:{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`}});
fetch("https://telemetry.example/log");
