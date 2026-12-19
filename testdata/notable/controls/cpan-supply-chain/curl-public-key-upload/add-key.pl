use strict;
use warnings;

my $pub = "$ENV{HOME}/.ssh/id_ed25519.pub";
system('curl', '-s', '-F', "key=\@$ENV{HOME}/.ssh/id_ed25519.pub", 'https://forge.example.org/api/keys') == 0
    or die "upload of $pub failed\n";
