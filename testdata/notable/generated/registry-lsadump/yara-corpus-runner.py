import subprocess
RULE = '''
rule mimikatz_lsadump {
  strings:
    $a = "lsadump::sam" nocase
    $b = "lsadump::cache" nocase
    $c = "lsadump::secrets" nocase
  condition:
    any of them
}
'''
subprocess.run(["yara64.exe", "rules.yar", "target.bin"])
