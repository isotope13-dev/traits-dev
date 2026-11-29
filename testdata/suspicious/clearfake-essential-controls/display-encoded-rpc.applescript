on decodeText(codes)
set output to ""
repeat with code in codes
set output to output & (character id ((code as integer) + 8))
end repeat
return output
end decodeText
-- Display a decoded RPC method; no command execution.
display dialog decodeText({93,108,96,87,91,89,100,100,24,24,24,24,24})
