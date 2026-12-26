; DOS listing helper, read-only directory traversal
.model tiny
.code
org 100h
start:
 mov ah,4eh
 int 21h
 mov ah,2fh
 int 21h
 mov si,bx
 add si,1ah
 lodsw
 mov ah,4fh
 int 21h
 mov ax,4c00h
 int 21h
end start
