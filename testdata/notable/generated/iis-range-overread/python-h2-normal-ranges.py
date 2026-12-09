import socket
import ssl
import h2.config
import h2.connection

def fetch_range(host, port, asset_path, cached_bytes):
    ctx = ssl.create_default_context()
    ctx.set_alpn_protocols(["h2"])
    sock = ctx.wrap_socket(socket.create_connection((host, port)), server_hostname=host)
    conn = h2.connection.H2Connection(config=h2.config.H2Configuration(client_side=True))
    conn.initiate_connection()
    total = len(cached_bytes)
    hdr_val = f"bytes=0-{total - 1}"
    conn.send_headers(1, [(":method", "GET"), (":path", asset_path), (":scheme", "https"), (":authority", host), ("range", hdr_val)], end_stream=True)
    sock.sendall(conn.data_to_send())
