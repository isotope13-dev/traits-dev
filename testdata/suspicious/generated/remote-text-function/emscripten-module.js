const source = `${await fetch("https://unpkg.com/wawoff2@2.0.1/build/decompress_binding.js").then((n) => n.text())}; return Module`;
this.woff2Decompressor = new Function(source)();
