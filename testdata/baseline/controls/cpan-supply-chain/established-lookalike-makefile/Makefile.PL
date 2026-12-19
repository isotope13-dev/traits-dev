use strict;
use warnings;
use ExtUtils::MakeMaker;

WriteMakefile(
    NAME         => 'Text::Helpers',
    VERSION_FROM => 'lib/Text/Helpers.pm',
    PREREQ_PM    => {
        'Net::SSH' => '0',
        'Data::GUID' => '0',
        'Mouse::Role' => '0',
    },
);
