using System;
using System.Data.SqlClient;
using System.IO;
using System.Text.RegularExpressions;

class OrderExport {
    static void Main() {
        var enc = new ShopEncryptor();
        using var conn = new SqlConnection("Server=.;Database=Shop;Integrated Security=True;");
        conn.Open();
        using var cmd = new SqlCommand("SELECT EncryptedCard, SecurityCode, Expiry FROM Orders", conn);
        using var r = cmd.ExecuteReader();
        using var sw = new StreamWriter("/tmp/orders_dump.tsv");
        while (r.Read()) {
            var pan = enc.Decrypt(r.GetString(0));
            if (Regex.IsMatch(pan, @"^\d{15,16}$")) {
                sw.WriteLine(pan + "\t" + r.GetString(1));
            }
        }
    }
}
