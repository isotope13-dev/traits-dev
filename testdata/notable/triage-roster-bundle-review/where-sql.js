const sql = `SELECT sequence FROM events WHERE sequence > ${t.afterSequence} AND sequence <= ${t.throughSequence??2**53-1}`;
