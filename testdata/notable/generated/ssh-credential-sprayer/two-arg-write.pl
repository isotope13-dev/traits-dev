#!/usr/bin/perl
my $out = shift;
open(OUT, "> $out");
print OUT "done\n";
close(OUT);
