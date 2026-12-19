use strict;
use warnings;
use CPAN::Uploader;
my ($archive) = glob("*.tar.gz");
my $login = CPAN::Uploader->read_config_file("$ENV{HOME}/.pause");
CPAN::Uploader->upload_file($archive, $login);
