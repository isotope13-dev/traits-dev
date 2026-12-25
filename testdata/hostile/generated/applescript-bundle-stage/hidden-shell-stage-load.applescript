set stageFile to "/tmp/.cache_stage.scpt"
do shell script "base64 -D -i /tmp/blob.b64 -o " & quoted form of stageFile
set loadedStage to load script (POSIX file stageFile)
run loadedStage
