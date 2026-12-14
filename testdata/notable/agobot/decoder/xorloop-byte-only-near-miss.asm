BITS 32
xorloop:
	xor byte [ebx+0x0E], 0xFF
	inc ebx
	loop xorloop
