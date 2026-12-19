const url = `/repos/${owner}/${name}/contents?ref=${branch}`;
fetch("https://api.github.com" + url);
