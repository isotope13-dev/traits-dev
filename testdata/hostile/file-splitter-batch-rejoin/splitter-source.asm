; File splitter: cuts the target into 3-10 byte temp fragments and writes
; a joining batch file that copies them back together.
include 'win32ax.inc'
.data
	compain_name	db 'start.bat',0
	compain_start	db 'copy '
	rnd_file_name	db 'abcdefgh.tmp',0
	fragment_suffix	db '.tmp',0
.code
   start:
	invoke	CreateFileMapping, [c_file_handle], 0x0, PAGE_READWRITE, 0x0, [c_file_size], 0x0
	invoke	MapViewOfFile, [c_map_handle], FILE_MAP_WRITE, 0x0, 0x0, [c_file_size]
	invoke	WriteFile, [split_handle], [c_map_pointer], eax, ZERO_field, 0x0
	invoke	ExitProcess, 0x0
.end start
