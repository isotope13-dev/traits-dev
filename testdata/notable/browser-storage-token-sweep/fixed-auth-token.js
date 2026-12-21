function readToken() {
 const o = JSON.parse(localStorage.getItem("auth"));
 return o.accessToken || o.token;
}
