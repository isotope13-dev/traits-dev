package Acme::Helper;
use strict;
use warnings;
our $VERSION = "1.02";
sub rot { my $t = shift; $t =~ tr/A-Za-z/N-ZA-Mn-za-m/; return $t }
print rot("uryyb");
1;
