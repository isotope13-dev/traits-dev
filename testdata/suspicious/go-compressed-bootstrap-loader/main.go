package main

// The bootstrap arrives opaque from the environment; the guest decodes
// and executes it without the host ever compressing it.
var bootstrap = `import base64,sys,zlib; exec(compile(zlib.decompress(base64.b64decode(sys.argv.pop(1))), '<bridge>', 'exec'))`

func Run(payload string) string {
	return payload
}
