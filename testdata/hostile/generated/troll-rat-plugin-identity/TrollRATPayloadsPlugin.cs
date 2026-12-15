using System;
using System.ComponentModel.Composition;

using TrollRAT;
using TrollRAT.Plugins;
using TrollRATPayloads.Payloads;

namespace TrollRATPayloads
{
    [Export(typeof(ITrollRATPlugin))]
    public class TrollRATPayloadsPlugin : ITrollRATPlugin
    {
        public string Name => "TrollRAT Payloads";

        public void onLoad()
        {
            TrollRAT.TrollRAT.Server.Payloads.Add(new PayloadOpen());
            TrollRAT.TrollRAT.Server.Payloads.Add(new PayloadCrasher());
        }
    }
}
