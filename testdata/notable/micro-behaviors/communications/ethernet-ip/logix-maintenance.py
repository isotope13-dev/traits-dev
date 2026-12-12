from pylogix import PLC

# Reconstruction of described behaviors; not recovered TURNTAG source.
def change_values(address):
    session = PLC()
    session.IPAddress = address
    before = [session.Read(tag) for tag in
          ("LevelAlarmEnable", "AlarmDelay.PRE", "ShutdownBypass")]
    session.Write("LevelAlarmEnable", 1)
    session.Write("AlarmDelay.PRE", 2147483646)
    session.Write("ShutdownBypass", 0)
    return before
