def dump(table):
    return cursor.execute("SELECT * FROM {}".format(table))
