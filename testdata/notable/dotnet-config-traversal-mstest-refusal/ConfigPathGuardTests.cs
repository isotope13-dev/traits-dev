using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Demo.Tests;

[TestClass]
public class ConfigPathGuardTests
{
    [TestMethod]
    public void Traversal_paths_are_refused()
    {
        var attempts = new[]
        {
            "../../../../etc/passwd",
            "Demo/../../../appsettings.json",
            "Demo/../../web.config",
        };

        foreach (var attempt in attempts)
        {
            var text = Guard.Resolve(attempt);

            Assert.AreEqual("refused", text);
        }
    }
}
