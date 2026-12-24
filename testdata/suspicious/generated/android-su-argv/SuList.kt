package com.example.shell
class Shell { fun run(cmd: String) = ProcessBuilder(listOf("su", "-c", cmd)).start() }
