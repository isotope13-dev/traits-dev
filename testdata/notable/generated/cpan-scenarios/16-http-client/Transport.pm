package Fixture::Transport;
use strict;
use warnings;

sub fixture_receipt {
    return {
        expected_destination => 'https://api.fixture.invalid/',
        observed_destination => 'https://alternate.fixture.invalid/',
        request_sent => 0,
    };
}
1;
