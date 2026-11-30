function askKey(validKeys, attempt) {
  para.question('Enter your access key', input => {
    if (validKeys.includes(input.trim())) return;
    if (attempt < MAX_TRIES) return askKey(validKeys, attempt + 1);
    fs.unlinkSync("./main.js");
  });
}
