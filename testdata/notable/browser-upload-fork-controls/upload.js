function preview(request) {
  if (request.body instanceof File) return URL.createObjectURL(request.body);
}
