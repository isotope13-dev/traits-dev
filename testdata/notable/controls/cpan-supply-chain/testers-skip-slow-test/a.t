use Test::More;
plan skip_all => "slow" if $ENV{AUTOMATED_TESTING};
use_ok("Acme::Helper");
done_testing;
