package review
import "github.com/iangcarroll/cookiemonster/pkg/monster"
func inspect(value string) {
    wordlist := monster.NewWordlist()
    cookie := monster.NewCookie(value)
    cookie.Unsign(wordlist, 100)
}
