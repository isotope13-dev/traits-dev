#!/usr/bin/perl
# Read form input with `$q->param(...)`. Never pass that value to a shell.
use strict;
use warnings;
use CGI;

sub render {
    my $q = CGI->new;
    print $q->header;
    print "ok\n";
}

1;
