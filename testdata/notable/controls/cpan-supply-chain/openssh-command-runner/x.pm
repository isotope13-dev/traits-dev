package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
use Net::OpenSSH;
sub run {
  my ($h, $u, $p, $cmd) = @_;
  my $ssh = Net::OpenSSH->new($h, user => $u, password => $p);
  return $ssh->capture($cmd);
}
1;
