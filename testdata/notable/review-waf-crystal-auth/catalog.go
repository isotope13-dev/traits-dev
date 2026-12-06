package main
func catalogRun() {
 cases := []catalogCase{
  {"LFI", "w.test", getPath("/download?file=../../../../etc/passwd"), 403},
  {"UPLOAD", "w.test", upload("/upload", "file", "shell.php", "image/png", `<?php system($_GET["c"]); ?>`), 403},
  {"SQLI", "w.test", getPath("/?id=1%27%20AND%20SLEEP(5)--"), 403},
 }
 for _, c := range cases {
  if got := c.request(c.host); got != c.status { panic("status mismatch") }
 }
}
