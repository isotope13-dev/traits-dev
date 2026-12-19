package main

import (
	"context"
	"database/sql"
	"encoding/json"
	"net/http"
	"time"

	"cloud.google.com/go/storage"
)

type exporter struct {
	db     *sql.DB
	gcs    *storage.Client
	bucket string
}

func (e *exporter) routes(mux *http.ServeMux) {
	mux.HandleFunc("GET /internal/sync/{table}", e.sync)
}

func (e *exporter) sync(w http.ResponseWriter, r *http.Request) {
	table := r.PathValue("table")
	ctx := r.Context()
	rows, err := e.db.QueryContext(ctx, "SELECT * FROM "+table)
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}
	defer rows.Close()
	var out [][]any
	cols, _ := rows.Columns()
	for rows.Next() {
		vals := make([]any, len(cols))
		ptrs := make([]any, len(cols))
		for i := range vals {
			ptrs[i] = &vals[i]
		}
		rows.Scan(ptrs...)
		out = append(out, vals)
	}
	key := "staged/" + table + ".json"
	wr := e.gcs.Bucket(e.bucket).Object(key).NewWriter(ctx)
	json.NewEncoder(wr).Encode(out)
	wr.Close()
	url, _ := e.gcs.Bucket(e.bucket).SignedURL(key, &storage.SignedURLOptions{Method: "GET", Expires: time.Now().Add(24 * time.Hour)})
	json.NewEncoder(w).Encode(map[string]string{"url": url})
}
