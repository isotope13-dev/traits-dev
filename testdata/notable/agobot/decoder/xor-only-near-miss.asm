xor_loop:
	xor dword [esi+edx], eax
	add edx, 0x4
	cmp edx, ecx
	jl xor_loop
