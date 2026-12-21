fn read_settings(conn: &rusqlite::Connection) -> rusqlite::Result<()> {
    let _query = conn.prepare("SELECT host_key, name, value FROM cookie_preferences")?;
    Ok(())
}
