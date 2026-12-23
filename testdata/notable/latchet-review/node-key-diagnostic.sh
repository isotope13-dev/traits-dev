#!/bin/sh
node=alice
echo "::error::$node node.key grants access beyond the current user"
echo "::error::$node node.key mode is $mode, expected 600"
echo "::error::$python validate.pem could not be read"
echo "::error::$perl validate.p12 could not be read"
echo "::error::$ruby validate.der could not be read"
