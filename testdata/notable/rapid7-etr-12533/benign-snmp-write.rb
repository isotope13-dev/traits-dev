OID = '1.3.6.1.2.1.1.6.0'
binding = SNMP::VarBind.new(OID, SNMP::OctetString.new('lab'))
snmp.set(binding)
