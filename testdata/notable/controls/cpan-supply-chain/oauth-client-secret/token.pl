use strict; use HTTP::Tiny;
my $res = HTTP::Tiny->new->post('https://login.vendor.com/oauth/token', {
    content => "grant_type=client_credentials&client_id=$ENV{CLIENT_ID}&client_secret=$ENV{CLIENT_SECRET}",
});
print $res->{content};
