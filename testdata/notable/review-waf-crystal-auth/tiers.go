package main
import "os"
func samples() (map[string][]string, []string) {
 attacks := map[string][]string{"ssti": {`${"freemarker.template.utility.Execute"?new()("id")}`}}
 benign := []string{"hello"}
 os.ReadFile("modsecurity-audit.log")
 return attacks, benign
}
