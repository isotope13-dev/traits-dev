package review

import (
    "os"
    "strings"
)
func skipCloud() {
    for _, entry := range os.Environ() {
        if strings.HasPrefix(entry, "AWS_") {
            continue
        }
    }
}
func unsetCloud() {
    for _, entry := range os.Environ() {
        if strings.HasPrefix(entry, "AZURE_") {
            os.Unsetenv(strings.SplitN(entry, "=", 2)[0])
        }
    }
}
