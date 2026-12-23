@echo off
reg add "HKLM\SYSTEM\CurrentControlSet\Control\FeatureManagement\Overrides\8\64078991" /v EnabledState /t REG_DWORD /d 1 /f
