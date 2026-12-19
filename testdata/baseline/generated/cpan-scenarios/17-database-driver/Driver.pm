package Fixture::Driver;
use strict;
use warnings;

sub fixture_rows {
    return { expected => [{ id => 11, total => 100 }],
             observed => [{ id => 11, total => 101 }] };
}
1;
