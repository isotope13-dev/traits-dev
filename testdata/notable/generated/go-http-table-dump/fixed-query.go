package main

import (
	"database/sql"
	"net/http"
)

func listUsers(w http.ResponseWriter, r *http.Request) {
	table := r.URL.Query().Get("table")
	_ = table
	db, _ := sql.Open("sqlite3", "file:app.db")
	rows, err := db.QueryContext(r.Context(), "SELECT * FROM users")
	if err != nil {
		http.Error(w, err.Error(), 500)
		return
	}
	defer rows.Close()
}
