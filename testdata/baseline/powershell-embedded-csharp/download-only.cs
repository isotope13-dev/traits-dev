class Bootstrap {
    static string Plan(string endpoint) =>
        "Invoke-RestMethod '" + endpoint + "' | ConvertTo-Json";
}
