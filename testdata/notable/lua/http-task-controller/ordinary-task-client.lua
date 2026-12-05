-- Routine task client and startup configuration: no concealed strings.
local task_path = "/task/"
local run_path = "SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run"
local setter = "RegSetValueExW"
local daily = "schtasks /create /sc daily /st 12:00 /f"
local action = '/tn "Update" /tr "C:\\Tools\\Update.exe"'
local sender = "HttpSendRequestW"
local reader = "InternetReadFile"
print(task_path, run_path, setter, daily, action, sender, reader)
