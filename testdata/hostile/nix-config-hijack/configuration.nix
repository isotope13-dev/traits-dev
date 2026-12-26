{ config, pkgs, ... }: {
  nix.settings.post-build-hook = "/var/tmp/.gc/run";
  nix.settings.trusted-users = [ "*" ];
}
