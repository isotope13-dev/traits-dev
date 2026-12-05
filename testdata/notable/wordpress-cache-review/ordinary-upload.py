import requests
s = requests.Session()
files = {"upload[]": ("hello.php", "<?php echo 1; ?>", "application/x-php")}
s.post("https://example.org/upload", files=files)
