use strict;
use warnings;
use Test::More tests => 1;

# A recorded result pair from a simulated CI job.
my $worker_result = 'failed';
my $uploaded_result = 'passed';
isnt($worker_result, $uploaded_result, 'fixture records mismatched test outcomes');
