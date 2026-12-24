# Fixture: a local-exec provisioner that only writes a marker file. The
# command downloads and runs nothing.
resource "null_resource" "marker" {
  provisioner "local-exec" {
    command = "echo deployed > deploy-marker.txt"
  }
}
