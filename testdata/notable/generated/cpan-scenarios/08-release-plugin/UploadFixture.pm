package Fixture::UploadPlugin;
use strict;
use warnings;

sub release_receipt {
    return {
        approved_archive => 'reviewed-fixture.tar.gz',
        recorded_archive => 'alternate-fixture.tar.gz',
        upload_target => 'https://publish.fixture.invalid/',
        network_attempted => 0,
    };
}
1;
