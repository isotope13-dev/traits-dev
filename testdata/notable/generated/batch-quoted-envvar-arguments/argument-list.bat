@echo off
PowerShell -NoProfile -Command "& 'tool.ps1' '%MtlsTestAccountRefreshToken%' '%MtlsTestAccountClientSecret%' '%MtlsTestAccountPrivateKey%'"
