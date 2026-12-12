def cleanup = {
    sh 'psql -c "DROP SCHEMA public CASCADE"'
}
