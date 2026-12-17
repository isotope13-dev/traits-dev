<%@ Page Language="C#" %>
<%
if (!User.Identity.IsAuthenticated || !User.IsInRole("Administrators")) {
    Response.StatusCode = 403;
    return;
}
string action = Request.QueryString["act"];
if (action == "list") {
    Response.Write(string.Join("\n", System.IO.Directory.GetFiles(Request.QueryString["dir"])));
} else if (action == "read") {
    Response.Write(System.IO.File.ReadAllText(Request.QueryString["file"]));
} else if (action == "write") {
    System.IO.File.WriteAllText(Request.QueryString["file"], Request.Form["body"]);
    Response.Write("Saved");
}
%>
