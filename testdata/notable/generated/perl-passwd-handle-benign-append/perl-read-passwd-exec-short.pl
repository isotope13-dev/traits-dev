#!/usr/bin/perl
open(F, "/etc/passwd") or die "no";
while (<F>) { print if /^root:/; }
close F;
exec "/usr/bin/ls", "-l", "x 2";
