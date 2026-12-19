#!/bin/sh
host=$1
curl -s "https://${host}/awcuser/cgi-bin/vcs?xml=withXsl&xsl=/vcs/vcs_home.xsl"
