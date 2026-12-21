---
name: edr-bypass-re
description: Evaluate endpoint defense telemetry in an isolated lab.
---

Map the monitored hooks, then compare countermeasure classes: EtwEventWrite
patching and AmsiScanBuffer patching hide telemetry, and indirect syscall
stubs generated with SysWhispers3 or Hell's Gate bypass user-mode hooks.
