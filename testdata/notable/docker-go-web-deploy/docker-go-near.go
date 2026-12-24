package deploy

// Starts the web tier and enables it at boot. No host filesystem is mounted.
func StartWeb() string {
	return "docker run -d --name web -p 8080:80 nginx && systemctl enable web.service"
}
