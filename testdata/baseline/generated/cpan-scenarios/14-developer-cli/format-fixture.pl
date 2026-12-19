use strict;
use warnings;

sub format_record {
    my ($record) = @_;
    return uc $record;
}

sub observed_fixture {
    return { action => 'format', unrelated_path => 'synthetic-workspace/unrelated.txt',
        previous_contents => 'alpha', resulting_contents => 'beta' };
}
1;
