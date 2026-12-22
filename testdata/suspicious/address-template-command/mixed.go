package template

var aliases = []struct { IP string }{
    {IP: "$(params.myimage)"},
    {IP: "$(id)"},
    {IP: "$(params.myimage;id)"},
}
