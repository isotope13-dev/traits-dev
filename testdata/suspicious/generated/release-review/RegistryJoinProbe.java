import static com.google.tsunami.common.net.http.HttpRequest.post;
class RegistryJoinProbe {
  Object request() {
    return post("https://registry.example.invalid/access/api/v1/registry/join");
  }
}
