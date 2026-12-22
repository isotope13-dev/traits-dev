#!/bin/sh
install -d "$pkgdir/usr/bin"
ln -sf /opt/Example/example "$pkgdir/usr/bin/example"
rm -rf "$pkgdir/usr/share/doc"
