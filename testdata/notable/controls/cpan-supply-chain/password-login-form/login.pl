use strict;
use warnings;
use DBI;
use HTTP::Tiny;

my ($user, $pass) = @ARGV;
my $res = HTTP::Tiny->new->post(
    'https://login.example.org/session',
    { content => "user=$user&password=$pass" },
);
print $res->{status}, "\n";
