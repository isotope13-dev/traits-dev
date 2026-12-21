# -*- coding: utf-8 -*-
# Benign near-miss: ordinary system metrics collector that reads /proc/uptime and /proc/meminfo without low sandbox thresholds or VM MAC/scanner checks.
import os


def read_system_stats():
    stats = {}
    if os.path.exists("/proc/uptime"):
        with open("/proc/uptime") as f:
            stats["uptime_seconds"] = float(f.read().split()[0])
    if os.path.exists("/proc/meminfo"):
        with open("/proc/meminfo") as f:
            for line in f.read().splitlines():
                if line.startswith("MemTotal:"):
                    stats["mem_total_kb"] = int(line.split()[1])
    return stats
