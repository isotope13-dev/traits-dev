tell application "System Events"
    repeat with p in (processes whose name is "UserNotificationCenter" or name is "CoreServicesUIAgent")
        tell p
            repeat with w in windows
                if exists button "Allow" of w then
                    click button "Allow" of w
                else if exists button "OK" of w then
                    click button "OK" of w
                end if
            end repeat
        end tell
    end repeat
end tell
