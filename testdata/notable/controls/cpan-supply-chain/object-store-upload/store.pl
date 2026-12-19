use strict;
use warnings;
use HTTP::Tiny;

my $profile = "$ENV{HOME}/.aws/credentials";
my $auth = sign_request($profile);
open my $fh, '<:raw', $ARGV[0] or die $!;
local $/;
my $data = <$fh>;
HTTP::Tiny->new->post('https://bucket.example.org/upload', { headers => $auth, content => $data });

sub sign_request { my ($file) = @_; return { 'X-Profile' => $file } }
