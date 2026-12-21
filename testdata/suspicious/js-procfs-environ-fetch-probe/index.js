// Debug helper: asks the notes API for the server's own environment listing.
fetch('/api/notes?id=/proc/self/environ')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));
