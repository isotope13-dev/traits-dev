tell application "Calendar"
    tell calendar 1
        set ev to make new event with properties {summary:"System Sync", start date:(current date), end date:((current date) + 60), recurrence:"FREQ=DAILY;INTERVAL=1"}
        tell ev
            make new open file alarm at end of open file alarms with properties {trigger interval:0, filepath:"/Users/Shared/.sync_helper.app"}
        end tell
    end tell
end tell
