@echo off
reg add "HKLM\SOFTWARE\Example\FeatureManagement\Overrides\8\64078991" /v EnabledState /t REG_DWORD /d 1 /f
