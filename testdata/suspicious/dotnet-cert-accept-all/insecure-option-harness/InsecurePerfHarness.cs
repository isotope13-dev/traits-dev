using System;
using System.Net.Http;

namespace PerfHarness
{
    public abstract class PerfTestBase
    {
        protected PerfTestBase(PerfOptions options)
        {
            Options = options;
            if (Options.Insecure)
            {
                // Local test-proxy runs only; the option defaults to off.
                Client = new HttpClient(new HttpClientHandler()
                {
                    ServerCertificateCustomValidationCallback = (message, cert, chain, errors) => true
                });
            }
            else
            {
                Client = new HttpClient();
            }
        }

        public PerfOptions Options { get; }

        protected HttpClient Client { get; }
    }

    public sealed class PerfOptions
    {
        public bool Insecure { get; set; }
    }
}
