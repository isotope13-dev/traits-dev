fn read_cookies(conn: &rusqlite::Connection) -> rusqlite::Result<()> {
    let _query = conn.prepare(
        "SELECT host_key, name, value, path, CAST(expires_utc AS TEXT), \
         CAST(last_access_utc AS TEXT), is_secure, is_httponly, has_expires, \
         is_persistent, samesite FROM cookies",
    )?;
    Ok(())
}
