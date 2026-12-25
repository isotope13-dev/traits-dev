using System;
using System.Data.SqlClient;
using System.IO;

class OrderReport {
    static void Main() {
        using var conn = new SqlConnection("Server=.;Database=Shop;Integrated Security=True;");
        conn.Open();
        using var cmd = new SqlCommand("SELECT OrderId, CustomerEmail, TotalAmount FROM Orders", conn);
        using var r = cmd.ExecuteReader();
        using var sw = new StreamWriter("/tmp/daily_orders.tsv");
        while (r.Read()) {
            sw.WriteLine(r.GetInt32(0) + "\t" + r.GetString(1) + "\t" + r.GetDecimal(2));
        }
    }
}
