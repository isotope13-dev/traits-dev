use strict;
use warnings;
use HTTP::Tiny;
use JSON::PP;

my $note = "Released $ENV{DIST_NAME} $ENV{DIST_VERSION}";
HTTP::Tiny->new->post(
    'https://discord.com/api/webhooks/123456789012345678/abcdefghijklmnopqrstuvwxyz',
    { content => encode_json({ content => $note }) },
);
