function host(read) {
  return !read.username && read.hostname;
}
function same(read, opens) {
  return host(read) === host(opens);
}
