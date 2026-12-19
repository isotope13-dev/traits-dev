package main

import (
	"database/sql"
	"fmt"
	"net/http"
)

func listTable(w http.ResponseWriter, r *http.Request) {
	table := r.URL.Query().Get("table")
	db, _ := sql.Open("sqlite3", "file:app.db")
	rows, err := db.QueryContext(r.Context(), fmt.Sprintf("SELECT * FROM %s", table))
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}
	defer rows.Close()
}
