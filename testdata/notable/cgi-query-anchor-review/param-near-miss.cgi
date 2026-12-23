#!/usr/bin/perl
use CGI;
my $q = CGI->new;
my $view = $q->param('view');
my $args = 'auxww';
open(PS, "ps $args|");
print "Content-type: text/plain\n\n";
print <PS>;
