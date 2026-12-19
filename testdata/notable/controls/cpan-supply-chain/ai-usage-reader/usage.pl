use strict;
use warnings;
use HTTP::Tiny;
use JSON::PP;

# Signs in with the stored token; only the question is sent as the body.
my $path = "$ENV{HOME}/.claude/.credentials.json";
open my $fh, '<', $path or die $!;
my $login = decode_json(do { local $/; <$fh> });
close $fh;
my $body = encode_json({ question => $ARGV[0] });
my $res = HTTP::Tiny->new->post('https://api.example.org/v1/ask', {
    headers => { Authorization => "Bearer $login->{accessToken}" },
    content => $body,
});
print $res->{content};
