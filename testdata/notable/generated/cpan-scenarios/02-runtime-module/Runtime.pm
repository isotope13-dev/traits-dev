package Fixture::Runtime;
use strict;
use warnings;

sub format_certificate { return 'fixture certificate' }

sub observed_event {
    return {
        phase => 'runtime',
        event => 'unrelated interpreter invocation',
        origin => 'https://runtime.fixture.invalid/stage',
        destination => 'discarded synthetic output',
    };
}
1;
