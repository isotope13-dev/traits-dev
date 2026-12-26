import org.junit.Test;
class DetectorTest {
 @Test
 public void probe() { assertMatch("php://data://text/plain;base64,PD9waHAgc3lzdGVtKCRfR0VUWydjbWQnXSk7Pz4=", "body", "lfi_php_wrappers", "php://data"); }
}
