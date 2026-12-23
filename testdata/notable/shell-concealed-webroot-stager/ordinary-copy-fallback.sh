#!/bin/sh
mv /srv/www/releases/stage /srv/www/releases/current 2>/dev/null || cat /srv/www/releases/stage > /srv/www/releases/current
