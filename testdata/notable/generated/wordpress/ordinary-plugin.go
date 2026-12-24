package main
import "mime/multipart"
var install = "/wp-admin/update.php?action=upload-plugin"
var form = "/wp-admin/plugin-install.php?tab=upload"
var payload = `<?php /* Plugin Name: Status */ echo "healthy";`
func upload(w *multipart.Writer) { w.CreateFormFile("pluginzip", "status.zip") }
var batch = "/wp-json/batch/v1"
var posts = "/wp/v2/posts?author_exclude=1"
var query = "SELECT SLEEP(1)"
