.386
.model flat
extrn FindFirstFileA:proc
extrn FindNextFileA:proc
extrn ExitProcess:proc
.code
start:
    push 0
    call ExitProcess
scan:
    push offset mask
    call FindFirstFileA
    push eax
    call FindNextFileA
    ret
check_headers:
    mov ebx, eax
    cmp word ptr [ebx],'ZM'
    jne fail
    cmp word ptr [edi],'EP'
    jne fail
    xor eax, eax
    ret
fail:
    mov eax, -1
    ret
.data
mask db '*.exe',0
end start
