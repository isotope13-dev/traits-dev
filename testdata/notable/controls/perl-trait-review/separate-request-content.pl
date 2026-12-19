use strict;
use warnings;
package Fixture::Recorder;
sub post { return [@_]; }
package main;
my $client = bless {}, 'Fixture::Recorder';
my $password = 'synthetic test value';
my $request = $client->post('https://pause.perl.org/', {content => 'fixture'});
my $record = {content => $password};
1;
