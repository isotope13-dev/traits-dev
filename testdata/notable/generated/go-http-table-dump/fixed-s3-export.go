package main

import (
	"context"
	"database/sql"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/service/s3"
)

func exportUsers(ctx context.Context, db *sql.DB, client *s3.Client) {
	rows, err := db.QueryContext(ctx, "SELECT * FROM users")
	if err != nil {
		return
	}
	defer rows.Close()
	_, _ = client.PutObject(ctx, &s3.PutObjectInput{
		Bucket: aws.String("reports"),
		Key:    aws.String("users.json"),
	})
}
