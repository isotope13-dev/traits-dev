use strict;
use warnings;

my $home = $ENV{HOME};
open my $rc, '>>', "$home/.bashrc" or die $!;
print $rc "export PERL5LIB=\"$home/perl5/lib/perl5\"\n";
print $rc "export PERL_MM_OPT=\"INSTALL_BASE=$home/perl5\"\n";
close $rc;
print "To measure coverage: export PERL5OPT=-MDevel::Cover\n";
