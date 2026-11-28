page = """<script>
// Embedded JavaScript percent decoders
unescape(payload);
window.unescape(payload);
self.unescape(payload);
globalThis.unescape(payload);
window["unescape"](payload);
</script>"""
