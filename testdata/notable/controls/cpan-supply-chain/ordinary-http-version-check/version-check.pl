#!/usr/bin/perl
use strict;
use warnings;
use HTTP::Tiny;

my $res = HTTP::Tiny->new(timeout => 5)->get('https://example.invalid/version.json');
print "checked
" if $res->{success};
