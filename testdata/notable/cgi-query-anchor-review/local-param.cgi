#!/usr/bin/perl
sub param { return 'ps auxww'; }
my $chosen = param('status');
open(PS, "$chosen|");
print <PS>;
