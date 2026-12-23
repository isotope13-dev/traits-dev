// Loads one page of cover metadata, then renders the cover image.
fetch("/api/covers?page=1").then(function (r) { return r.json(); }).then(function (body) {
  var cover = "https://cdn.example.com/base/aHR0cHM6Ly9mb3VyaG9pLmNvbS9zdGFydC02MjgvY292ZXItdC5qcGc=.cache";
  document.getElementById("cover").src = cover;
});
