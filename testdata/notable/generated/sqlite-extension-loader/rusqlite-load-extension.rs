use rusqlite::Connection;

fn open_with_extension(entry: &str) -> rusqlite::Result<Connection> {
    let conn = Connection::open_in_memory()?;
    unsafe {
        conn.load_extension_enable()?;
        conn.load_extension("./libsearch.so", Some(entry))?;
        conn.load_extension_disable()?;
    }
    Ok(conn)
}
