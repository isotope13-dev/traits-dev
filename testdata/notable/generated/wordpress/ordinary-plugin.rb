require 'net/http'
uri = '/wp-admin/update.php'
query = { 'action' => 'upload-plugin' }
form = '/wp-admin/plugin-install.php?tab=upload'
field = 'form-data; name="pluginzip"; filename="status.zip"'
payload = '<?php /* Plugin Name: Status */ echo "healthy";'
