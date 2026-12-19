use strict;
use warnings;
package Fixture::Recorder;
sub post { return [@_]; }
package main;
local %ENV = (PAUSE_PASSWORD => 'synthetic-value');
my $client = bless {}, 'Fixture::Recorder';
my $upload = $client->post('https://pause.perl.org/', {content => $ENV{PAUSE_PASSWORD}});
my $status = $client->post('https://status.fixture.invalid/', {content => 'fixture'});
1;
