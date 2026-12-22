package fixture
import web "net/http"
func request(data []byte) { web.Get(string(data)) }
