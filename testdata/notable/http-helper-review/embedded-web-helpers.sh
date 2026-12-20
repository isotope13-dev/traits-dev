#!/bin/sh
perl -MLWP::Simple -e 'print "HTTP helper loaded\n"'
ruby -ropen-uri -e 'puts URI.open(__FILE__).read'
php -r 'echo file_get_contents(__FILE__);'
