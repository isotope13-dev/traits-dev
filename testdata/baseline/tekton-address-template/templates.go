package template

var aliases = []struct { IP string }{
    {IP: "$(params.myimage)"},
    {IP: "$(params.myimage[0])"},
    {IP: "$(params.myObject.key1)"},
    {IP: "$(context.task.name)"},
    {IP: "$(workspaces.source.path)"},
}
