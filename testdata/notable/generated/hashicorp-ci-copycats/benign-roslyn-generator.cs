using Microsoft.CodeAnalysis;

[Generator]
public class VersionInfoGenerator : IIncrementalGenerator
{
    public void Initialize(IncrementalGeneratorInitializationContext context)
    {
        context.RegisterPostInitializationOutput(ctx =>
            ctx.AddSource("VersionInfo.g.cs", "internal static class VersionInfo { public const string Version = \"1.2.3\"; }"));
    }
}
