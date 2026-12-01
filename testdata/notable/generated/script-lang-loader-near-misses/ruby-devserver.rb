# Start the dev server in the background and open the browser.
pid = spawn("bundle", "exec", "puma", "-p", "3000", out: File::NULL, err: File::NULL, pgroup: true)
Process.detach(pid)
system("open", "http://localhost:3000")
