my $d = `mysqldump --single-transaction app`;
open my $f, ">", "/var/backups/app.sql" or die;
print $f $d;
close $f;
