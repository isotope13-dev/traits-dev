var p=new java.lang.ProcessBuilder("bash").redirectErrorStream(true).start();
print(p.getInputStream());
