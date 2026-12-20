import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import okhttp3.Response;
import okhttp3.ResponseBody;
class D {
  void save(Response response, File out) throws Exception {
    ResponseBody body = response.body();
    InputStream in = body.byteStream();
    try (FileOutputStream fos = new FileOutputStream(out)) {
      in.transferTo(fos);
    }
  }
}
