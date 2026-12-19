package Fixture::Parser;
use strict;
use warnings;

sub fixture_round_trip {
    return { input => { retries => 1 }, written => { retries => 3 } };
}
1;
