use strict;
use warnings;
use HTTP::Tiny;

my $file = shift or die "usage: upload.pl TARBALL\n";
my $res = HTTP::Tiny->new->post(
    'https://pause.perl.org/pause/authenquery',
    { content => "HIDDENNAME=$ENV{PAUSE_USER}&password=$ENV{PAUSE_PASSWORD}&file=$file" },
);
die $res->{reason} unless $res->{success};
