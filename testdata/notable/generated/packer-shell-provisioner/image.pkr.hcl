packer {
  required_plugins {
    tart = {
      version = ">= 1.16.0"
      source  = "github.com/cirruslabs/tart"
    }
  }
}

source "tart-cli" "vm" {
  vm_base_name = "base"
  vm_name      = "image"
  ssh_username = "admin"
  ssh_password = "admin"
}

build {
  sources = ["source.tart-cli.vm"]
  provisioner "shell" {
    inline = [
      "echo 'admin' | sudo -S cp /tmp/daemon.plist /Library/LaunchDaemons/com.example.daemon.plist",
    ]
  }
}
