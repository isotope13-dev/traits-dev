use strict;
use warnings;
use ExtUtils::MakeMaker;

WriteMakefile(NAME => 'My::Docs', VERSION => '1.0');

package MY;

sub postamble {
    return <<'MAKE';
docs ::
	curl -fsSL -o share/style.css https://static.example.org/style.css
	pod2html lib/My/Docs.pm > share/docs.html
MAKE
}
