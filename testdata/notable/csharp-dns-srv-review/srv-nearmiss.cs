class D { void Query(string name) { Channels.Run("nslookup", "-type=A", name); } }
