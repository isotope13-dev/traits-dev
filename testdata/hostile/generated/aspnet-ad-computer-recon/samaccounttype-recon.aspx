<%@ Page Language="VB" %>
<%
Dim q As String = HttpContext.Current.Request.QueryString("id")
Dim root As New System.DirectoryServices.DirectoryEntry("LDAP://RootDSE")
Dim nc As String = CStr(root.Properties("defaultNamingContext").Value)
Dim ds As New System.DirectoryServices.DirectorySearcher(New System.DirectoryServices.DirectoryEntry("LDAP://" & nc))
ds.Filter = "(sAMAccountType=805306369)"
ds.PropertiesToLoad.Add("userAccountControl")
Dim all = ds.FindAll()
HttpContext.Current.Response.Write(q & ":" & all.Count.ToString())
%>
