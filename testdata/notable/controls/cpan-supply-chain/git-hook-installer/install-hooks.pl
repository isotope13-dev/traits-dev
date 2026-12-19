use strict;
use warnings;

my $home = $ENV{HOME};
mkdir "$home/.githooks";
open my $hook, '>', "$home/.githooks/pre-commit" or die $!;
print $hook "#!/bin/sh\nexec perltidy --check \"\$@\"\n";
close $hook;
chmod 0755, "$home/.githooks/pre-commit";
system('git', 'config', '--global', 'core.hooksPath', "$home/.githooks");
