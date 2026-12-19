my $home = $ENV{HOME} // die;
system('sh', '-c', "(crontab -l; echo '0 3 * * * $home/bin/backup') | crontab -");
