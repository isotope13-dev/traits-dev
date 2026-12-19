use strict;
use warnings;
use Test::More;

plan skip_all => 'no token' unless $ENV{DNS_API_TOKEN};
for my $host (qw(www mail)) {
    my $out = `nslookup $host.example.org`;
    like $out, qr/Address/, $host;
}
my $id = unpack('H*', 'abc');
done_testing;
