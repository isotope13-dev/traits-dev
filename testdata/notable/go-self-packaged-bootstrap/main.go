package main

import (
	"bytes"
	"compress/zlib"
	"encoding/base64"
	"io"
)

// The host compresses its own helper to fit a size-limited transport;
// the guest unpacks it on execution. Self-packaging, not concealment
// of a foreign payload.
var bootstrap = `import base64,sys,zlib; exec(compile(zlib.decompress(base64.b64decode(sys.argv.pop(1))), '<bridge>', 'exec'))`

func Pack(script string) string {
	var buf bytes.Buffer
	w := zlib.NewWriter(&buf)
	io.WriteString(w, script)
	w.Close()
	return base64.StdEncoding.EncodeToString(buf.Bytes())
}
