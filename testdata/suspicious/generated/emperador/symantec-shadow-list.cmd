sc stop SepMasterService
sc config SepMasterService start= disabled
cmd /C vssadmin.exe List Shadows /All
