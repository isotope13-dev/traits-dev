use strict;
use warnings;

system('cpanm', '--quiet', '--mirror', 'https://cpan.example.org/', '--installdeps', '.') == 0 or die;
system('cpanm', '--mirror', 'http://192.168.4.10/cpan', '--mirror-only', 'My::Private') == 0 or die;
