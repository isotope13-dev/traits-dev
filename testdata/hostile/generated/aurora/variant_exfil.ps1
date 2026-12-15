& "C:\ProgramData\scvhost.exe" cp D:\Finance s3://backup-drop/fin/
s5cmd.exe sync C:\Data\Export s3://stage-bucket/out/
