@echo off
Auditpol /set /subcategory:"System Integrity" /success:disable /failure:enable
Auditpol /set /subcategory:"Security State Change" /success:disable /failure:enable
