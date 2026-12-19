#!/usr/bin/env perl
use strict;
use warnings;

# A local helper named get reads configuration keys; it fetches nothing.
my $dom = {};
sub get { my ($name) = @_; return $dom->{$name}; }

my $grub = get("grub");
system("/bin/true");
print "installed $grub\n";
