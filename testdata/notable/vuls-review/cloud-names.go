package inventory
import ("os"; "strings")
func namesOnly() []string {
 names := []string{}
 for _, entry := range os.Environ() {
  name := strings.SplitN(entry, "=", 2)[0]
  if strings.HasPrefix(name, "AWS_") {
   names = append(names, name)
   os.Setenv(name, "")
  }
 }
 return names
}
