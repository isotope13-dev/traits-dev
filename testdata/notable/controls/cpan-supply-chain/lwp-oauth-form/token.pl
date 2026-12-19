use strict;
use warnings;
use LWP::UserAgent;

my $ua = LWP::UserAgent->new;
my $res = $ua->post('https://auth.example.org/oauth/token',
    Content => [ grant_type => 'client_credentials', client_id => 'ci', client_secret => $ENV{CLIENT_SECRET} ]);
print $res->decoded_content;
