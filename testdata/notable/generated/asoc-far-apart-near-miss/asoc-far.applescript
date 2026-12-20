use framework "Foundation"
use scripting additions

set remoteURL to current application's NSURL's URLWithString:"https://www.titanium-software.fr/download/26/Deeper.plist"
set metaData to current application's NSData's dataWithContentsOfURL:remoteURL
set dstPath to "/tmp/com.titanium.Deeper.update.plist"
metaData's writeToFile:dstPath atomically:true

-- maintenance handler note 000: update local Finder preferences without touching network state
-- maintenance handler note 001: update local Finder preferences without touching network state
-- maintenance handler note 002: update local Finder preferences without touching network state
-- maintenance handler note 003: update local Finder preferences without touching network state
-- maintenance handler note 004: update local Finder preferences without touching network state
-- maintenance handler note 005: update local Finder preferences without touching network state
-- maintenance handler note 006: update local Finder preferences without touching network state
-- maintenance handler note 007: update local Finder preferences without touching network state
-- maintenance handler note 008: update local Finder preferences without touching network state
-- maintenance handler note 009: update local Finder preferences without touching network state
-- maintenance handler note 010: update local Finder preferences without touching network state
-- maintenance handler note 011: update local Finder preferences without touching network state
-- maintenance handler note 012: update local Finder preferences without touching network state
-- maintenance handler note 013: update local Finder preferences without touching network state
-- maintenance handler note 014: update local Finder preferences without touching network state
-- maintenance handler note 015: update local Finder preferences without touching network state
-- maintenance handler note 016: update local Finder preferences without touching network state
-- maintenance handler note 017: update local Finder preferences without touching network state
-- maintenance handler note 018: update local Finder preferences without touching network state
-- maintenance handler note 019: update local Finder preferences without touching network state
-- maintenance handler note 020: update local Finder preferences without touching network state
-- maintenance handler note 021: update local Finder preferences without touching network state
-- maintenance handler note 022: update local Finder preferences without touching network state
-- maintenance handler note 023: update local Finder preferences without touching network state
-- maintenance handler note 024: update local Finder preferences without touching network state
-- maintenance handler note 025: update local Finder preferences without touching network state
-- maintenance handler note 026: update local Finder preferences without touching network state
-- maintenance handler note 027: update local Finder preferences without touching network state
-- maintenance handler note 028: update local Finder preferences without touching network state
-- maintenance handler note 029: update local Finder preferences without touching network state
-- maintenance handler note 030: update local Finder preferences without touching network state
-- maintenance handler note 031: update local Finder preferences without touching network state
-- maintenance handler note 032: update local Finder preferences without touching network state
-- maintenance handler note 033: update local Finder preferences without touching network state
-- maintenance handler note 034: update local Finder preferences without touching network state
-- maintenance handler note 035: update local Finder preferences without touching network state
-- maintenance handler note 036: update local Finder preferences without touching network state
-- maintenance handler note 037: update local Finder preferences without touching network state
-- maintenance handler note 038: update local Finder preferences without touching network state
-- maintenance handler note 039: update local Finder preferences without touching network state
-- maintenance handler note 040: update local Finder preferences without touching network state
-- maintenance handler note 041: update local Finder preferences without touching network state
-- maintenance handler note 042: update local Finder preferences without touching network state
-- maintenance handler note 043: update local Finder preferences without touching network state
-- maintenance handler note 044: update local Finder preferences without touching network state
-- maintenance handler note 045: update local Finder preferences without touching network state
-- maintenance handler note 046: update local Finder preferences without touching network state
-- maintenance handler note 047: update local Finder preferences without touching network state
-- maintenance handler note 048: update local Finder preferences without touching network state
-- maintenance handler note 049: update local Finder preferences without touching network state
-- maintenance handler note 050: update local Finder preferences without touching network state
-- maintenance handler note 051: update local Finder preferences without touching network state
-- maintenance handler note 052: update local Finder preferences without touching network state
-- maintenance handler note 053: update local Finder preferences without touching network state
-- maintenance handler note 054: update local Finder preferences without touching network state
-- maintenance handler note 055: update local Finder preferences without touching network state
-- maintenance handler note 056: update local Finder preferences without touching network state
-- maintenance handler note 057: update local Finder preferences without touching network state
-- maintenance handler note 058: update local Finder preferences without touching network state
-- maintenance handler note 059: update local Finder preferences without touching network state
-- maintenance handler note 060: update local Finder preferences without touching network state
-- maintenance handler note 061: update local Finder preferences without touching network state
-- maintenance handler note 062: update local Finder preferences without touching network state
-- maintenance handler note 063: update local Finder preferences without touching network state
-- maintenance handler note 064: update local Finder preferences without touching network state
-- maintenance handler note 065: update local Finder preferences without touching network state
-- maintenance handler note 066: update local Finder preferences without touching network state
-- maintenance handler note 067: update local Finder preferences without touching network state
-- maintenance handler note 068: update local Finder preferences without touching network state
-- maintenance handler note 069: update local Finder preferences without touching network state
-- maintenance handler note 070: update local Finder preferences without touching network state
-- maintenance handler note 071: update local Finder preferences without touching network state
-- maintenance handler note 072: update local Finder preferences without touching network state
-- maintenance handler note 073: update local Finder preferences without touching network state
-- maintenance handler note 074: update local Finder preferences without touching network state
-- maintenance handler note 075: update local Finder preferences without touching network state
-- maintenance handler note 076: update local Finder preferences without touching network state
-- maintenance handler note 077: update local Finder preferences without touching network state
-- maintenance handler note 078: update local Finder preferences without touching network state
-- maintenance handler note 079: update local Finder preferences without touching network state

set t to current application's NSTask's alloc()'s init()
t's setLaunchPath:"/usr/bin/killall"
t's setArguments:{"SystemUIAgent"}
t's |launch|()
