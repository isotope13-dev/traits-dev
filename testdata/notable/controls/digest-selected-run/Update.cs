using System;
using System.Diagnostics;
using System.IO;
using System.Security.Cryptography;

static class Update {
    public static void Apply(string installer, string expected) {
        using var stream = File.OpenRead(installer);
        var actual = Convert.ToHexString(SHA256.HashData(stream));
        if (!actual.Equals(expected, StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("Update checksum mismatch");
        Process.Start(installer, "/quiet");
    }
}
