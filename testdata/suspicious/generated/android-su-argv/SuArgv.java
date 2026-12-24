package com.example.shell;
class Shell { void run(String cmd) throws Exception { Runtime.getRuntime().exec(new String[] {"/debug_ramdisk/su", "-c", cmd}); } }
