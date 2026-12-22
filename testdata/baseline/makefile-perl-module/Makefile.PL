use strict;
use warnings;
use ExtUtils::MakeMaker;

WriteMakefile(
	NAME          => 'Example::Module',
	VERSION_FROM  => 'lib/Example/Module.pm',
	ABSTRACT_FROM => 'lib/Example/Module.pm',
	PREREQ_PM     => {
		'Carp'  => 0,
		'Scalar::Util' => 0,
	},
	TEST_REQUIRES => {
		'Test::More' => 0,
	},
);
