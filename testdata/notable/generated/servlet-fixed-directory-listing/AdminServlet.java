import javax.servlet.http.*;
import java.io.*;
import java.util.*;
class AdminServlet {
  void serve(HttpServletRequest req, HttpServletResponse resp) throws Exception {
    String action = req.getParameter("action");
    String wantFile = req.getParameter("file");
    List<File> signatureFiles = new LinkedList<>();
    getSignatureFiles(signatureFiles, new File("/etc/cfm/rules"));
    OutputStream out = resp.getOutputStream();
    out.write(("" + signatureFiles.size()).getBytes());
  }
  private void getSignatureFiles(List<File> files, File path) {
    if (path.isDirectory()) {
      for (File entry : path.listFiles()) { getSignatureFiles(files, entry); }
    } else if (path.getName().endsWith(".rules")) {
      files.add(path);
    }
  }
}
