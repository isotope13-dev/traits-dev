package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
for my $f (qw(name age)) {
  my $code = "sub $f { \$_[0]{$f} }";
  eval $code; die $@ if $@;
}
my $r = reverse "abc";
1;
