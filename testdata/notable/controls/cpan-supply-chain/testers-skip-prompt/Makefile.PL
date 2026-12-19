use ExtUtils::MakeMaker;
my $ans = $ENV{AUTOMATED_TESTING} ? "n" : prompt("Install scripts?", "y");
WriteMakefile(NAME => "Acme::Helper", VERSION => "1.0");
