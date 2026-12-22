const journal = Buffer.alloc(32);
journal.writeBigUInt64LE(0x0002_0000_0000_0000n, 8);
