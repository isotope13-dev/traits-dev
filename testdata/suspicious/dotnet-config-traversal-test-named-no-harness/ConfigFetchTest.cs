namespace Demo.Probes;

public class ConfigFetchTest
{
    public string Probe()
    {
        var path = "../../../web.config";
        return System.IO.File.ReadAllText(path);
    }
}
