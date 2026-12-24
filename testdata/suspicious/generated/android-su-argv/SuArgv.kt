package com.example.shell
class Shell { fun run(cmd: String) = Runtime.getRuntime().exec(arrayOf("/sbin/su", "0", cmd)) }
