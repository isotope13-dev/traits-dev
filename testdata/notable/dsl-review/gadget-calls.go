package review

import (
    "github.com/projectdiscovery/dsl/deserialization"
    "github.com/vulncheck-oss/go-exploit/dotnet"
)

func build(gadget, command, encoding, formatter string) {
    _ = deserialization.GenerateJavaGadget(gadget, command, encoding)
    _ = deserialization.GenerateDotNetGadget(gadget, command, formatter, encoding)
    _, _ = dotnet.CreateWindowsIdentity(command, "", formatter)
    _, _ = dotnet.CreateClaimsPrincipal(command, "", formatter)
    _, _ = dotnet.CreateTypeConfuseDelegate(command, "", formatter)
}
