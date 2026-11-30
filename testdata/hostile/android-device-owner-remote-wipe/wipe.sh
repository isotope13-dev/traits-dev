#!/system/bin/sh
dpm set-device-owner com.example.agent/.Receiver 2>&1
dpm wipe-data 2>&1
