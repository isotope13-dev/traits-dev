// Decoded-stage control: the payload string is tilde-escaped so the plain
// percent form never appears in the file, then reassembled at run time.
var payload = "~48~65~6c~6c~6f~20~74~69~6c~64~65~21";
var percent = payload.replace(/~/g, "%");
