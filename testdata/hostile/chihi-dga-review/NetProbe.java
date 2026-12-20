import java.net.InetAddress;
public class NetProbe {
    static String stepLabel(String seed, int steps) {
        char[] buf = seed.toCharArray();
        for (int n = 0; n < steps; n++) {
            boolean c = true;
            for (int k = buf.length - 1; k >= 0 && c; k--) {
                switch (buf[k]) {
                    case '9': buf[k] = 'a'; c = false; break;
                    case 'z': buf[k] = '0'; c = true; break;
                    default: buf[k]++; c = false; break;
                }
            }
            if (c) buf = ("1" + new String(buf)).toCharArray();
        }
        return new String(buf);
    }
    public static boolean probeAddr(String seed, int idx) throws Exception {
        String host = stepLabel(seed, idx * idx * (seed.charAt(0) + 1)) + ".com";
        return InetAddress.getByName(host).getHostAddress().length() > 0;
    }
}
