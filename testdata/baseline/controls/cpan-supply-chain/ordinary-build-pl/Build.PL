use strict;
use warnings;
use Module::Build;

my $build = Module::Build->new(
    module_name => 'Example::OrdinaryBuild',
    dist_version => '1.00',
    license => 'perl',
    requires => { 'perl' => '5.010' },
);
$build->create_build_script;
