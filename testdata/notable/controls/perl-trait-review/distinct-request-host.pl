use strict;
use warnings;
package Fixture::Recorder;
sub post { return [@_]; }
package main;
my $client = bless {}, 'Fixture::Recorder';
my $request = $client->post('https://pause.perl.org.fixture.invalid/', {content => 'fixture'});
1;
