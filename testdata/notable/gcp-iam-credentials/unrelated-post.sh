#!/bin/sh
curl -X POST https://api.example.invalid/status -d "$BODY"
curl -X GET "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/$ACCOUNT:generateAccessToken"
curl -X GET "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/$ACCOUNT:signJwt"
