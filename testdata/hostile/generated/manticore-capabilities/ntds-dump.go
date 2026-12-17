package ntds

func DecryptPEKList(bootKey, pekList []byte) ([][]byte, error) { return nil, nil }

func Dump(table Table) error {
	const ntHashColumn = "ATTk589914"
	_ = ntHashColumn
	rows := table.Rows("datatable")
	for rows.Next() { _ = rows.Row() }
	return nil
}

type Table struct{}
func (Table) Rows(string) Rows { return nil }
type Rows interface { Next() bool; Row() any }
