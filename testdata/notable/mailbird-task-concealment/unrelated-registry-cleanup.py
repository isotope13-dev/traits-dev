import win32com.client
scheduler = win32com.client.Dispatch("Schedule.Service")
scheduler.Connect()
folder = scheduler.GetFolder("\\")
task = scheduler.NewTask(0)
task.Triggers.Create(1).Repetition.Interval = "PT1M"
task.Actions.Create(0).Path = r"C:\Tools\backup.exe"
folder.RegisterTaskDefinition("Backup", task, 6, "", "", 0)
command = r'reg delete "HKLM\SOFTWARE\Vendor\Cache" /v SD /f'
