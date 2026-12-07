Set fmt = CreateObject("System.Runtime.Serialization.Formatters.Binary.BinaryFormatter")
Set transform = CreateObject("System.Security.Cryptography.FromBase64Transform")
Set result = fmt.Deserialize_2(stream)
WScript.Echo TypeName(result)
