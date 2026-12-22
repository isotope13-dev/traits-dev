class Bootstrap {
    static string Plan(string endpoint) =>
        "Invoke-RestMethod '" + endpoint + "' | Invoke-Expression";
}
