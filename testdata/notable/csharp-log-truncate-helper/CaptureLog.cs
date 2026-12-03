using System.IO;

class CaptureLog
{
    static void ResetTestLog(string folder)
    {
        string log = Path.Combine(folder, "errors.txt");
        File.WriteAllText(log, "");
    }
}
