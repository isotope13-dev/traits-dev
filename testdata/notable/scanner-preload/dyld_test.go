package preload

import (
    "strings"
    "testing"
)

func TestDyldInput(t *testing.T) {
    input := `#!/bin/sh
export DYLD_INSERT_LIBRARIES=/tmp/x.dylib
exec /usr/bin/id
`
    if !strings.Contains(input, "DYLD_INSERT_LIBRARIES") {
        t.Fatal("missing test input")
    }
}
