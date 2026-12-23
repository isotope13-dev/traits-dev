<?php
extract($_POST);
if (isset($name, $data)) { $w = fopen($name, 'w'); fwrite($w, $data); fclose($w); }
