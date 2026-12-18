export function patch(data) {
  data.errno = 0;
  data.response_code = 0;
  data.success = true;
  return data;
}
