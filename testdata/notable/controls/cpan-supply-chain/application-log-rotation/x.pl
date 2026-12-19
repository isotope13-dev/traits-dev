my $log = "/var/log/app/access.log";
rename $log, "$log.1";
unlink "$log.9";
open my $f, ">", $log;
close $f;
