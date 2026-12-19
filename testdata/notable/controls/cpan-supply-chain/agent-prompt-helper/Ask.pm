package Acme::Ask;
use strict;
use warnings;
our $VERSION = "1.02";
sub ask {
  my ($self, $question) = @_;
  system("claude", "-p", $question) == 0 or die "claude failed";
}
1;
