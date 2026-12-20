import java.io.InputStream;
import okhttp3.Response;
import okhttp3.ResponseBody;
class D {
  byte[] load(Response response) throws Exception {
    ResponseBody body = response.body();
    InputStream in = body.byteStream();
    return in.readAllBytes();
  }
}
