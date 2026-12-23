<?php
function navigation($folder) {
 return "<a href='browse/" . $folder . "/?select=all' onClick='return selectFolder();'>Select</a>";
}
