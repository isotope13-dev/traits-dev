$ ! Stage the gnv$curl images for install
$ set def [.src]
$ copy [--.src]curl.exe 'new_gnu'[usr.bin]gnv$curl.exe/prot=w:re
$ exit
