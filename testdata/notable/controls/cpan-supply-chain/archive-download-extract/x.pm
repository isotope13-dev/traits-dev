package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
use LWP::Simple;
sub update {
  my $f = "/tmp/zones.tar.gz";
  getstore("https://data.iana.org/time-zones/tzdata-latest.tar.gz", $f);
  system("tar", "xzf", $f);
}
1;
