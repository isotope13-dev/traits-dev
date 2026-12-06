const note = "sudo apt-get install bash-completion";
const endpoint = "https://example.com/docs";
const response = await fetch(endpoint);
const contents = await response.text();
console.log(note, contents);
