class D { void Query(string name) { Channels.Run("nslookup", "-type=SRV", name); } }
