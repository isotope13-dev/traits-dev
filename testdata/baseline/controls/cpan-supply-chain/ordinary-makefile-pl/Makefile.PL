use strict;
use warnings;
use ExtUtils::MakeMaker;

WriteMakefile(
    NAME         => 'Example::Ordinary',
    VERSION_FROM => 'lib/Example/Ordinary.pm',
    ABSTRACT     => 'Ordinary helper',
    AUTHOR       => 'Example Author <author@example.invalid>',
    LICENSE      => 'perl_5',
    PREREQ_PM    => { 'Exporter' => 0 },
);
