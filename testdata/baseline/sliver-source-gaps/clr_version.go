package inspect

import clr "github.com/Ne0nd0g/go-clr"

// Reports installed runtimes; no assembly is loaded.
func runtimes() ([]string, error) {
	host, err := clr.CLRCreateInstance(clr.CLSID_CLRMetaHost, clr.IID_ICLRMetaHost)
	if err != nil {
		return nil, err
	}
	return clr.GetInstalledRuntimes(host)
}
