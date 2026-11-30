#!/bin/sh
curl --request POST -H "Authorization: Bearer $SESSION" "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/$ACCOUNT:generateAccessToken" -d "$BODY"
curl --request POST -H "Authorization: Bearer $SESSION" "https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/$ACCOUNT:signJwt" -d "$BODY"
