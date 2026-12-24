# Turn off Defender cloud reporting and automatic sample upload on this workstation.
Set-MpPreference -MAPSReporting 0
Set-MpPreference -SubmitSamplesConsent 2
