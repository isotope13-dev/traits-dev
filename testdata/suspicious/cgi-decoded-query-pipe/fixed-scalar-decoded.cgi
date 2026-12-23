#!/usr/bin/perl
print "Content-type: text/html\n\n";
my %param = ();
my $buffer = $ENV{'QUERY_STRING'};
foreach my $pair (split(/&/, $buffer)) {
    my ($name, $value) = split(/=/, $pair);
    $value =~ s/%([a-fA-F0-9][a-fA-F0-9])/pack("C", hex($1))/eg;
    $param{$name} = $value;
}
my $args = 'auxww';
open(PS, "ps $args|");
print <PS>;
print "<p>Last query: $param{view}</p>\n";
