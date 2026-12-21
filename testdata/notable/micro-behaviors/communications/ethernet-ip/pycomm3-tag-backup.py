from pycomm3 import LogixDriver


def backup_single_plc():
    with LogixDriver("192.168.10.20") as plc:
        tags = plc.get_tag_list()
        return [plc.read(t["tag_name"]) for t in tags]
