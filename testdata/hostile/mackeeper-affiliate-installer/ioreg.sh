#!/bin/sh
MK_INSTALLER_MAC_ADDRESS=$(networksetup -getmacaddress en0)
MK_INSTALLER_SERIAL_NUMBER=$(ioreg -c IOPlatformExpertDevice | awk -F\" '/IOPlatformSerialNumber/{print $(NF-1)}')
MK_INSTALLER_DEVICE_ID=$(echo "${MK_INSTALLER_SERIAL_NUMBER}|${MK_INSTALLER_MAC_ADDRESS}")
curl --data "step=MKInstallEvents&affid=${AFFID}&device_id=${MK_INSTALLER_DEVICE_ID}" https://events.example.invalid/event
installer -pkg "$PACKAGE" -target LocalSystem
