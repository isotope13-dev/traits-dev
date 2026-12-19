package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
sub capture {
  open my $save, ">&", \*STDERR or die;
  open STDERR, ">&", \*STDOUT or die;
  my $r = system("/bin/sh", "-c", $_[0]);
  open STDERR, ">&", $save;
  return $r;
}
1;
