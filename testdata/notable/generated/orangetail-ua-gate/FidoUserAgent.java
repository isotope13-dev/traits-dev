class FidoUserAgent {
  void assertion(HttpServletRequest httpRequest) {
    String ua = httpRequest.getHeader("User-Agent");
    createAssertionService(metadata, httpRequest.getRemoteAddr(), ua);
  }
}
