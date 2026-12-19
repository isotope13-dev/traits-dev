Process p = new ProcessBuilder("gradle", "build").redirectErrorStream(true).start();
Socket s = new Socket("metrics.example.com", 9125);
s.getOutputStream().write(1);
s.close();
p.destroy();
