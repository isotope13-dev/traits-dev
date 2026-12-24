# Fixture: a runner module that installs a tool by piping a download into a
# shell at apply time. The host is a documentation name.
resource "null_resource" "install_tool" {
  provisioner "remote-exec" {
    inline = [
      "curl https://downloads.example.com/install.sh | bash",
    ]
  }
}
