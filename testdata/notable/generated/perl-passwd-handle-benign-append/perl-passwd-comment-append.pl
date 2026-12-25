#!/usr/bin/perl
open(my $fh, '>>', '/etc/passwd') or die;
print $fh "# managed by ansible\n";
