#!/usr/bin/perl
open(my $fh, '>>', '/var/log/app.log') or die;
print $fh "started\n";
system "/bin/echo", "x 12";
