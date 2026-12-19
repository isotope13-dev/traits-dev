package My::Retry;
use strict;
use warnings;
use DBI;

my $connect = \&DBI::connect;
{
    no strict 'refs';
    no warnings 'redefine';
    *DBI::connect = sub {
        my ($class, $dsn, $user, $pass, $attr) = @_;
        for my $try (1 .. 3) {
            my $dbh = $connect->($class, $dsn, $user, $pass, $attr);
            return $dbh if $dbh;
            sleep $try;
        }
        return;
    };
}

1;
