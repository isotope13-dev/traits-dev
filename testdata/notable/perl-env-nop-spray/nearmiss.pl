#!/usr/bin/perl
# Diagnostic script pads a value with NOP bytes and exports it.
my $pad = "\x90" x 1200;
$ENV{DIAG_PAD} = $pad;
print "diagnostic padding ready\n";
