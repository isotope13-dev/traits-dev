[script]
n0=on *:TEXT:!status:*:{ echo -a $gettok(%line,1,32) }
n1=on *:SOCKREAD:test:{ sockread %line }
n2=alias connect-test { sockopen test localhost 1234 }
n3=alias auth { sockwrite $sockname PWD $+ 14438136782715101980 }
