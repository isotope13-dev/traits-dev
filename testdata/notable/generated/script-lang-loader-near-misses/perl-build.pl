use strict;
use LWP::Simple;
my $tgz = "/tmp/build-$$.tgz";
getstore("https://cpan.metacpan.org/authors/id/A/AC/ACME/Foo-1.0.tar.gz", $tgz) == 200 or die;
system("tar", "xzf", $tgz, "-C", "/tmp/build");
chmod 0755, "/tmp/build/Foo-1.0/configure";
system("cd /tmp/build/Foo-1.0 && ./configure && make");
