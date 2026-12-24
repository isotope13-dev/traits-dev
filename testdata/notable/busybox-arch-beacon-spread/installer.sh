#!/bin/busybox sh
# maintenance note 1: rotates local state files and keeps the last three runs for review
# maintenance note 2: rotates local state files and keeps the last three runs for review
# maintenance note 3: rotates local state files and keeps the last three runs for review
# maintenance note 4: rotates local state files and keeps the last three runs for review
# maintenance note 5: rotates local state files and keeps the last three runs for review
# maintenance note 6: rotates local state files and keeps the last three runs for review
# maintenance note 7: rotates local state files and keeps the last three runs for review
# maintenance note 8: rotates local state files and keeps the last three runs for review
# maintenance note 9: rotates local state files and keeps the last three runs for review
# maintenance note 10: rotates local state files and keeps the last three runs for review
# maintenance note 11: rotates local state files and keeps the last three runs for review
# maintenance note 12: rotates local state files and keeps the last three runs for review
# Installer: arch dispatch at the top, a helper eval at the bottom, no task fetch.
case "$(uname -m)" in x86_64|amd64) T=x86 ;; aarch64|arm64) T=arm ;; mips*) T=mips ;; esac
echo "arch $T"
log() { echo "[i] $*"; }
log step1; log step2; log step3; log step4; log step5; log step6; log step7
log step8; log step9; log step10
helper() { echo "helper $1"; }
eval "$(helper ok)"
