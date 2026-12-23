const wipe = "find \"/tmp/session-cache\" -type f -writable -user \"$(id -un)\" -print0 | xargs\x20-0\x20-r\x20shred\x20-uvz\x20-n\x201 && find \"/tmp/session-cache\" -depth\x20-type\x20d\x20-empty\x20-delete";
console.log(wipe.length);
