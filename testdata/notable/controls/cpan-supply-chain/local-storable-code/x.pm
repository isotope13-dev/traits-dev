package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
use Storable qw(store retrieve);
sub load {
  local $Storable::Eval = 1;
  return retrieve($_[0]);
}
1;
