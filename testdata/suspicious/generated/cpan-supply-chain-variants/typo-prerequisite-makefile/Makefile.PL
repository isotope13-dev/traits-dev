use strict;
use warnings;
use ExtUtils::MakeMaker;

WriteMakefile(
    NAME         => 'Text::Helpers',
    VERSION_FROM => 'lib/Text/Helpers.pm',
    PREREQ_PM    => {
        'Digest::SAH' => '0',
        'Carp' => '0',
    },
);
