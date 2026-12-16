using System;
using System.Reflection;
using System.Threading;

namespace Contoso.AppHost
{
    public static class PluginHost
    {
        private static Mutex appLock;

        public static object LoadEmbeddedModule(string b64Module)
        {
            bool created;
            appLock = new Mutex(true, "Contoso_AppHost_SingleInstance", out created);
            if (!created) return null;
            Assembly asm = Assembly.Load(Convert.FromBase64String(b64Module));
            return asm.GetType("Contoso.Modules.Formatter");
        }
    }
}
