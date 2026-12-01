---
external help file: Microsoft.PowerShell.Commands.Utility.dll-Help.xml
Locale: en-US
Module Name: Microsoft.PowerShell.Utility
ms.date: 01/20/2026
online version: https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/invoke-restmethod?view=powershell-5.1&WT.mc_id=ps-gethelp
schema: 2.0.0
---

# Invoke-RestMethod

## SYNOPSIS

Sends an HTTP or HTTPS request to a RESTful web service.

## EXAMPLES

### Example 3: Accept self-signed certificates

```powershell
# Next, allow the use of self-signed SSL certificates.
[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
Invoke-RestMethod -Uri https://self-signed.example.test/api
```

### Example 4: Filter processes by working set

```powershell
Get-Process | Where-Object WorkingSet -GT 20MB
```
