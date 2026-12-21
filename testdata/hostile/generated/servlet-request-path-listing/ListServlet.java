import javax.servlet.http.*;
class Probe {
  void doGet(HttpServletRequest req, HttpServletResponse resp) throws Exception {
    String path = req.getParameter("file");
    File file = new File(path);
    File[] afile = file.listFiles();
    resp.getWriter().write("" + afile.length);
  }
}
