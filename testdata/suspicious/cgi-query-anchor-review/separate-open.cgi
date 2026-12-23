#!/usr/bin/perl
my $path = $ENV{'QUERY_STRING'};
open(FILE, $path);
my $args = 'auxww';
open(PS, "ps $args|");
print <PS>;
