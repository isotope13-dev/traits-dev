<%@ Page Language="C#" %>
<script runat="server">void Save() {
 Incoming.PostedFile.SaveAs(Server.MapPath("uploads/avatar.png")); }</script>