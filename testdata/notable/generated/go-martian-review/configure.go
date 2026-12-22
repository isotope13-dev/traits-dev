package capture

import (
    "github.com/google/martian/v3"
    intercept "github.com/google/martian/v3/mitm"
)

func configure(proxy *martian.Proxy, config *intercept.Config) {
    proxy.SetMITM(config)
}
