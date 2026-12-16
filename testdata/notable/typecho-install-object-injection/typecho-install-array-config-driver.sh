#!/bin/sh
# Drive a stock Typecho install to completion (array config, no objects).
curl -s -b '__typecho_config=a:2:{s:5:"admin";s:4:"user";s:3:"url";s:4:"http";}' \
  'http://target/install.php?finish'
