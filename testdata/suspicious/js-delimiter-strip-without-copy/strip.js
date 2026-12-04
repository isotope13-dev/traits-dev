function unpack(s) { return s.replace(/§¤¶•ªº‡/g, ""); }
var text = unpack("§¤¶•ªº‡SGVsbG8s§¤¶•ªº‡IHdvcmxkIQ==");
var out = new ActiveXObject("Scripting.FileSystemObject");
out.CreateTextFile("C:\\Users\\Public\\Documents\\note.txt", true).Write(text);
