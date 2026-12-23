#!/bin/sh
# Test helper: a GPG signing key is not a wallet key.
signingPrivateKey=""
signingPrivateKeyId="4D642DE8B678C79D"
curl --fail -X POST http://test:totallysafe@localhost:3000/api/v1/users
