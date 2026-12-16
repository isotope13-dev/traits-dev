require 'origami'
include Origami

pdf = PDF.new
# Same PDF open binding, but the embedded bytes are ordinary data.
blob = "\x89\x50\x4e\x47\x0d\x0a\x1a\x0a\x00\x00\x00\x0d"
jscript = "app.alert('hello');"
exploit = Action::JavaScript.new(Stream.new(jscript))
pdf.onDocumentOpen(exploit)
pdf.save("hello.pdf")
