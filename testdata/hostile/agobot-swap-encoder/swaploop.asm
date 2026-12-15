; Agobot3 - a modular IRC bot for Win32 / Linux
; Copyright (c) 2004 Ago and the Agobot team

BITS 32
ORG 0x0

swap_loop:
	push ebx
	mov bx, word [esi+edx]
	mov di, word [esi+edx+2]
	mov word [esi+edx], di
	mov word [esi+edx+2], bx
	pop ebx
	add edx, 0x4
	cmp edx, ecx
	jl swap_loop
