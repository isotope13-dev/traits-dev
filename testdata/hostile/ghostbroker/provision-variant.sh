#!/system/bin/sh
# variant: renamed package and log, cmd deviceidle, no dpm
PKG=com.example.tradepro
OUT=/data/local/tmp/.tp_setup.log
appops set $PKG PROJECT_MEDIA allow >>$OUT 2>&1
settings put secure enabled_accessibility_services $PKG/com.example.tradepro.CtlService >>$OUT 2>&1
settings put secure accessibility_enabled 1 >>$OUT 2>&1
cmd deviceidle whitelist +$PKG >>$OUT 2>&1
echo done >>$OUT
