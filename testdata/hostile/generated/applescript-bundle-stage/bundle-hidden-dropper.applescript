set srcBin to POSIX path of (path to resource "syncd")
set dstBin to "/Users/Shared/.syncd_agent"
do shell script "cp " & quoted form of srcBin & " " & quoted form of dstBin & " && chmod +x " & quoted form of dstBin & " && " & quoted form of dstBin & " &"
