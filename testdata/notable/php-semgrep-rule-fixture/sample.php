<?php
// Native static fixtures only. Never execute this file.
// ruleid: php.request-command-injection
system($_GET['cmd']);
// ok: php.request-command-injection
system('fixed-command');
