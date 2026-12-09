tell application "System Events"
    set folder actions enabled to true
    attach action to (path to downloads folder) using (POSIX file "/Users/Shared/.helper.scpt")
end tell
