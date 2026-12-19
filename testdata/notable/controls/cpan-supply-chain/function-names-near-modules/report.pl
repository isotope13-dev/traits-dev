#!/usr/bin/perl
use strict;
use warnings;
use Getopt::Long;
use Pod::Usage;
use Time::Local;

my ($help, $day) = (0, 1);
GetOptions('help' => \$help, 'day=i' => \$day) or pod2usage(2);
pod2usage(1) if $help;

my $start = timelocal(0, 0, 0, $day, 0, 2026);
printf "Report starts %s\n", scalar localtime $start;

__END__

=head1 SYNOPSIS

report.pl [--day N]

=cut
