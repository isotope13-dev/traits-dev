#!/usr/bin/perl
my $view = $ENV{'QUERY_STRING'};
# open(OUT, "$view|");
print "Content-type: text/plain\n\n";
print "Selected view: $view";
