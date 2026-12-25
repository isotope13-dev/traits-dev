#!/system/bin/sh
# benign: test-lab script enables an automation accessibility service and Doze exemption
PKG=org.example.uiautomator
settings put secure enabled_accessibility_services $PKG/.AutomationService
settings put secure accessibility_enabled 1
dumpsys deviceidle whitelist +$PKG
