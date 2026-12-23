String cmd = 'curl -H "User-Agent: application/json" http://internal.example.invalid/'
['bash','-lc',cmd].execute()
