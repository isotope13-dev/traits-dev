public class InvoiceCounter {
    public static String nextId(String cur, int delta) {
        char[] ch = cur.toCharArray();
        for (int i = 0; i < delta; i++) {
            boolean carry = true;
            for (int j = ch.length - 1; j >= 0 && carry; j--) {
                switch (ch[j]) {
                    case '9': ch[j] = 'a'; carry = false; break;
                    case 'z': ch[j] = '0'; carry = true; break;
                    default: ch[j]++; carry = false; break;
                }
            }
            if (carry) ch = ("1" + new String(ch)).toCharArray();
        }
        return "https://orders.example.com/id/" + new String(ch) + ".com";
    }
}
