import java.net.Socket

Process p = new ProcessBuilder("gradle", "--console=plain", "build").redirectErrorStream(true).start()
Socket s = new Socket("metrics.example.com", 9125)
s.getOutputStream().write(p.getInputStream().getBytes())
s.close()
