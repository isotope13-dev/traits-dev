use strict;
use warnings;

# Recorded configure-stage event. This input performs no I/O.
sub fixture_event {
    return {
        phase => 'configure',
        event => 'unexpected process',
        remote => 'https://configure.fixture.invalid/helper',
        outcome => 'would execute downloaded helper',
    };
}
1;
