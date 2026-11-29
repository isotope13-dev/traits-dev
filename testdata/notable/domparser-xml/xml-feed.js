async function read(url) {
 const response = await fetch(url);
 const doc = new DOMParser().parseFromString(await response.text(), "text/xml");
 return doc.querySelector("input[name=csrf]").value;
}
