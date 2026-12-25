#!/system/bin/sh
# benign: QA harness pre-approves screen recording for a test build and makes it admin
PKG=org.example.recorder.debug
appops set $PKG PROJECT_MEDIA allow
dpm set-active-admin $PKG/.DeviceAdmin
