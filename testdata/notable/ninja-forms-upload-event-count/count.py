# Audit helper: counts Ninja Forms upload events in the WP debug log
import re
with open("debug.log") as fh:
    hits = sum(1 for line in fh if "nf_fu_upload" in line)
print(f"nf_fu_upload events: {hits}")
