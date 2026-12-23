#!/usr/bin/perl
my $view = $ENV{'QUERY_STRING'};
my $args = 'auxww';
open(PS, "ps $args|");
print "Content-type: text/plain\n\n";
print <PS>;
print $view;
