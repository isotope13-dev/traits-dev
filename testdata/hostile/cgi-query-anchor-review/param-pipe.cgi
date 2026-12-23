#!/usr/bin/perl
use CGI;
my $q = CGI->new;
my $chosen = $q->param('action');
open(RESULT, "$chosen 2>&1 |") or die $!;
print "Content-type: text/plain\n\n";
print <RESULT>;
