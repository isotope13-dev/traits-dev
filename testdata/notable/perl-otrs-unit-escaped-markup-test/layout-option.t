use strict;
use warnings;
use utf8;

use Kernel::System::UnitTest::RegisterDriver;

our $Self;

my @Tests = (
    {
        Name       => 'Special characters',
        ResultTree => q{<select name="test" id="test">
<option value="1||&quot;&gt;&lt;script&gt;alert('hey there');&lt;/script&gt;">&quot;&gt;&lt;script&gt;</option>
</select>},
    },
);

for my $Test (@Tests) {
    $Self->True( defined $Test->{ResultTree}, "$Test->{Name} has an expected result" );
}

1;
