using Xunit;

namespace Demo.Tests;

public class ConfigPathGuardTests
{
    [Fact]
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

            Assert.Equal("refused", text);
        }
    }
}
