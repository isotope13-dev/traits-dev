function save(record) {
return fetch("https://project.firebaseio.com/status.json", {method: "PUT", body: JSON.stringify(record)});
}
