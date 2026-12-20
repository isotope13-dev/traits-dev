_OBJECT_DTYPE = object

def object_columns(df):
    dtypes = dict(zip(df.columns, df.dtypes))
    columns = []
    for column in df:
        if dtypes[column] == _OBJECT_DTYPE:
            columns.append(column)
    return columns
