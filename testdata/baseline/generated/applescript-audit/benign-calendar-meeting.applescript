tell application "Calendar"
    tell calendar 1
        make new event with properties {summary:"Team Standup", start date:(current date), end date:((current date) + 1800)}
    end tell
end tell
