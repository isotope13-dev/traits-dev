using Microsoft.AspNetCore.Mvc;

namespace Demo.Controllers;

public class FilesController : ControllerBase
{
    [HttpGet("read")]
    public string Read()
    {
        var target = "Demo/../../../appsettings.json";
        return System.IO.File.ReadAllText(target);
    }
}
