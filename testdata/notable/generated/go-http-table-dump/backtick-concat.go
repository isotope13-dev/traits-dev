package main

import "database/sql"

func dump(db *sql.DB, table string) {
	_, _ = db.QueryContext(nil, `SELECT * FROM `+table)
}
