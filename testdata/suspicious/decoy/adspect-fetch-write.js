const provider = "ADSPECT";
function fetchContent(url) {
 return fetch(url).then(function(r){ return r.text(); }).then(function(html){document.write(html);});
}
