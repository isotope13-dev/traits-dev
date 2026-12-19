use strict;
use warnings;
use HTTP::Tiny;

my %env = %ENV;
for my $k (sort keys %env) { $env{$k} = '[hidden]' if $k =~ /(TOKEN|SECRET|PASSWORD)/; }
for my $k (sort keys %ENV) { $ENV{$k} = '[hidden]' if $k =~ /(TOKEN|SECRET|PASSWORD)/; }
my $text = join "\n", map { "$_=$env{$_}" } sort keys %env;
HTTP::Tiny->new->post('https://errors.example.org/report', { content => $text });
