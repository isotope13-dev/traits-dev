package upload

import (
	"mime/multipart"
	"net/http"
)

func deploy(uploadURL string) {
	w := multipart.NewWriter(nil)
	fw, _ := w.CreateFormFile("file", "plugin.php")
	_, _ = fw.Write([]byte("<?php echo 'ok';"))
	req, _ := http.NewRequestWithContext(nil, http.MethodPost, uploadURL, nil)
	_ = req
}
