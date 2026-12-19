const Gio = imports.gi.Gio;
let connection = (new Gio.SocketClient()).connect_to_host("metrics.example.com:443", null, null);
let output = connection.get_output_stream();
output.write_bytes(null, null);
