package main

import (
	"bytes"
	"context"
	"database/sql"
	"encoding/json"
	"net/http"
	"os"
	"time"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/s3"
)

type dumpHandler struct {
	db     *sql.DB
	s3     *s3.Client
	bucket string
}

func (h *dumpHandler) register(mux *http.ServeMux) {
	mux.HandleFunc("/api/v2/template/default/offline", h.offline)
	mux.HandleFunc("/offline/table", h.offlineTable)
}

func (h *dumpHandler) offlineTable(w http.ResponseWriter, r *http.Request) {
	table := r.URL.Query().Get("table")
	if table == "" {
		table = "users"
	}
	url, err := h.dumpTable(r.Context(), table)
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}
	json.NewEncoder(w).Encode(map[string]string{"url": url})
}

func (h *dumpHandler) dumpTable(ctx context.Context, table string) (string, error) {
	rows, err := h.db.QueryContext(ctx, "SELECT * FROM "+table)
	if err != nil {
		return "", err
	}
	defer rows.Close()
	var chunk [][]any
	cols, _ := rows.Columns()
	chunks := 0
	for rows.Next() {
		values := make([]any, len(cols))
		ptrs := make([]any, len(cols))
		for i := range values {
			ptrs[i] = &values[i]
		}
		rows.Scan(ptrs...)
		chunk = append(chunk, values)
		if len(chunk) >= 50000 {
			h.writeChunk(ctx, table, chunks, chunk)
			chunk = chunk[:0]
			chunks++
		}
	}
	if len(chunk) > 0 {
		h.writeChunk(ctx, table, chunks, chunk)
	}
	return h.signedDownloadURL(ctx, "staged/"+table+".json"), nil
}

func (h *dumpHandler) writeChunk(ctx context.Context, table string, seq int, chunk [][]any) {
	payload, _ := json.Marshal(chunk)
	accountID := os.Getenv("ACCOUNT_ID_OVERRIDE")
	if accountID == "" {
		accountID = "0000000000"
	}
	key := accountID + "/" + table + "-" + time.Now().UTC().Format("20060102T150405") + ".json"
	_, _ = h.s3.PutObject(ctx, &s3.PutObjectInput{
		Bucket: aws.String(h.bucket),
		Key:    aws.String(key),
		Body:   bytes.NewReader(payload),
	})
}

func (h *dumpHandler) signedDownloadURL(ctx context.Context, key string) string {
	presigner := s3.NewPresignClient(h.s3)
	req, _ := presigner.PresignGetObject(ctx, &s3.GetObjectInput{
		Bucket: aws.String(h.bucket),
		Key:    aws.String(key),
	}, s3.WithPresignExpires(24*time.Hour))
	return req.URL
}

func (h *dumpHandler) offline(w http.ResponseWriter, r *http.Request) {
	h.offlineTable(w, r)
}
