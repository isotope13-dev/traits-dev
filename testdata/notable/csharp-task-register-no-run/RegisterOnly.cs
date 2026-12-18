using System;
using System.Reflection;

namespace TaskRegistrar
{
    internal static class Program
    {
        private static void Main(string[] args)
        {
            Type type = Type.GetTypeFromProgID("Schedule.Service");
            object service = Activator.CreateInstance(type);
            object folder = type.InvokeMember("GetFolder", BindingFlags.InvokeMethod, null, service, new object[] { "\\" });
            folder.GetType().InvokeMember("RegisterTaskDefinition", BindingFlags.InvokeMethod, null, folder, new object[] { args[0], null, 6, null, null, 3, null });
        }
    }
}
