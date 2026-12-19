def dump(table):
    return cursor.execute("SELECT * FROM %s" % table)
