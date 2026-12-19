my $home = $ENV{HOME} // '/tmp';
system('rm', '-rf', "$home/Downloads/build-cache");
system('rm', '-rf', "$home/.cache/app", "$home/.cache/app2");
