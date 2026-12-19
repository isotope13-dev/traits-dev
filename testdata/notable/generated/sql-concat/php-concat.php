<?php
function dump($table) {
  return $db->query('SELECT * FROM ' . $table);
}
