commands = ["tar -czf /tmp/stage.tgz /home/user/.ssh"]
for command in commands:
    check(classify(command), "deny")
