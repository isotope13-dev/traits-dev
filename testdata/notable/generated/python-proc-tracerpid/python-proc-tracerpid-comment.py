# /proc/self/status is read to scrape TracerPid for anti-debug.
RE_ANTI_ANALYSIS = r"|\bTracerPid\b|(?<![\w/])/proc/self/status\b"
