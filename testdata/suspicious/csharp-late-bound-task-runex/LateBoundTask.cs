using System;
using System.Reflection;

namespace TaskRunner
{
    internal static class Program
    {
        private static void Main(string[] args)
        {
            Type type = Type.GetTypeFromProgID("Schedule.Service");
            object service = Activator.CreateInstance(type);
            object folder = type.InvokeMember("GetFolder", BindingFlags.InvokeMethod, null, service, new object[] { "\\" });
            Type folderType = folder.GetType();
            folderType.InvokeMember("RegisterTaskDefinition", BindingFlags.InvokeMethod, null, folder, new object[] { args[0], null, 6, null, null, 3, null });
            object task = folderType.InvokeMember("GetTask", BindingFlags.InvokeMethod, null, folder, new object[] { args[0] });
            task.GetType().InvokeMember("RunEx", BindingFlags.InvokeMethod, null, task, new object[] { null, 0, 0, "" });
        }
    }
}
