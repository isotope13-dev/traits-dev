package client

const probe = `<?php $sock=fsockopen("%s",%d); fwrite($sock, "ping"); ?>`
