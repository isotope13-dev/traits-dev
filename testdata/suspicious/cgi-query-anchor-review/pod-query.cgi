#!/usr/bin/perl
=pod
my $cmd = $ENV{'QUERY_STRING'};
=cut
my $args = 'auxww';
open(PS, "ps $args|");
print <PS>;
