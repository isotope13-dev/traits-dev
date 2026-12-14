using System.Data.SQLite;
class LocalDatabase {
 SQLiteConnection connection;
 void
 InsertDataTrade
 () { connection.Open(); }
 void
 GetDataNews
 () { connection.Close(); }
}
