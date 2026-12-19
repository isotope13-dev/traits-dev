use strict;
use warnings;

sub fixture_postamble {
    return <<'MAKE';
fixture-generated:
	@:
MAKE
}

sub install_manifest {
    return ['lib/Fixture/Build.pm', 'lib/Fixture/Unreviewed.pm'];
}
1;
